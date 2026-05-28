function resolveImagePath(imgValue) {
    if (!imgValue || typeof imgValue !== 'string') return '';
    const trimmed = imgValue.trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) return trimmed;
    if (trimmed.startsWith('../')) return trimmed;
    if (trimmed.startsWith('images/')) return `../${trimmed}`;
    return trimmed;
}

function normalizeText(value) {
    return (value || '')
        .toString()
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

function renderVisual(item) {
    const src = resolveImagePath(item.img);
    if (!src) return '<div class="mockup-vector-icon">N/A</div>';
    return `<img src="${src}" alt="${item.nume}" class="product-transparent-img" loading="lazy">`;
}

function renderCatalog(itemsList) {
    const grid = document.getElementById('catalog-products-grid');
    const noProductsMsg = document.getElementById('no-products-message');
    if (!grid) return;

    if (itemsList.length === 0) {
        grid.innerHTML = '';
        if (noProductsMsg) noProductsMsg.classList.remove('d-none');
        return;
    }

    if (noProductsMsg) noProductsMsg.classList.add('d-none');

    grid.innerHTML = itemsList.map(item => {
        const inCart = LootCart.isInCart(item.id);
        return `
        <div class="col">
            <div class="premium-card">
                ${item.promo ? `<div class="card-discount-badge">-15% Ofertă</div>` : ''}
                <div class="card-visual" onclick="location.href='produs.html?id=${item.id}'">${renderVisual(item)}</div>
                <div class="card-info">
                    <span class="card-meta">${item.joc} &bull; ${item.tip}</span>
                    <h3 class="card-title">${item.nume}</h3>
                    <div class="card-footer">
                        <span class="price-tag">${item.pret} MDL</span>
                        <button class="buy-btn-icon ${inCart ? 'is-in-cart' : ''}" onclick="buyItem(${item.id}); event.stopPropagation();">
                            <i data-lucide="shopping-cart" style="width:18px; height:18px;"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
}

function applyFilters() {
    const searchInput = document.getElementById('catalog-search-input');
    const searchQuery = searchInput ? normalizeText(searchInput.value) : '';
    const selectedGames = Array.from(document.querySelectorAll('input[name="game-filter"]:checked')).map(cb => normalizeText(cb.value));
    const selectedTypes = Array.from(document.querySelectorAll('input[name="type-filter"]:checked')).map(cb => normalizeText(cb.value));
    const maxPrice = parseInt((document.getElementById('price-range-slider') || { value: 5000 }).value, 10);
    const params = new URLSearchParams(window.location.search);
    const categoryQuery = normalizeText(params.get('categorie'));

    const filteredProducts = produse.filter(product => {
        const n = normalizeText(product.nume);
        const j = normalizeText(product.joc);
        const t = normalizeText(product.tip);
        const categoryMatches = categoryQuery !== 'battle-pass'
            || ['pass', 'permis', 'abonament'].some(token => t.includes(token));
        const typeMatches = selectedTypes.length === 0 || selectedTypes.some(tp => {
            if (tp.includes('abonament')) {
                return ['pass', 'permis', 'abonament'].some(token => t.includes(token));
            }
            return t.includes(tp);
        });

        return n.includes(searchQuery)
            && (selectedGames.length === 0 || selectedGames.some(g => j.includes(g)))
            && typeMatches
            && categoryMatches
            && product.pret <= maxPrice;
    });

    renderCatalog(filteredProducts);
}

function buyItem(id) {
    const selectedProduct = produse.find(p => p.id === id);
    if (!selectedProduct) return;
    LootCart.addItem(id, 1);
    LootCart.updateNavbarCounters();
    LootCart.showToast(`Adăugat în coș: ${selectedProduct.nume}`);
    applyFilters();
}

function setCheckedByName(name, value) {
    const checkbox = Array.from(document.querySelectorAll(`input[name="${name}"]`))
        .find(el => normalizeText(el.value) === normalizeText(value));
    if (checkbox) checkbox.checked = true;
}

function initFiltersFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const joc = params.get('joc');
    const categorie = params.get('categorie');
    if (joc) setCheckedByName('game-filter', joc);
    if (categorie) {
        const normalized = normalizeText(categorie);
        if (normalized === 'skinuri') setCheckedByName('type-filter', 'Skin');
        if (normalized === 'valuta') setCheckedByName('type-filter', 'Valuta');
        if (normalized === 'battle-pass') {
            setCheckedByName('type-filter', 'Abonament');
        }
    }
}

window.addEventListener('DOMContentLoaded', () => {
    LootCart.updateNavbarCounters();
    initFiltersFromQuery();
    applyFilters();

    const searchInput = document.getElementById('catalog-search-input');
    if (searchInput) searchInput.addEventListener('input', applyFilters);

    const priceSlider = document.getElementById('price-range-slider');
    if (priceSlider) priceSlider.addEventListener('input', (e) => {
        const label = document.getElementById('price-current-value');
        if (label) label.innerText = `${e.target.value} MDL`;
        applyFilters();
    });

    document.querySelectorAll('input[name="game-filter"], input[name="type-filter"]').forEach(cb => cb.addEventListener('change', applyFilters));
    if (window.lucide) window.lucide.createIcons();
});
