document.addEventListener('DOMContentLoaded', () => {
    renderPromotions();
    LootCart.updateNavbarCounters();
});

function resolveImagePath(imgValue) {
    if (!imgValue || typeof imgValue !== 'string') return '';
    const trimmed = imgValue.trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) return trimmed;
    if (trimmed.startsWith('../')) return trimmed;
    if (trimmed.startsWith('images/')) return `../${trimmed}`;
    return trimmed;
}

function renderVisual(item) {
    const src = resolveImagePath(item.img);
    if (!src) return '<div class="mockup-vector-icon">N/A</div>';
    return `<img src="${src}" alt="${item.nume}" class="product-transparent-img" loading="lazy">`;
}

function renderPromotions() {
    const container = document.getElementById('promotions-container');
    if (!container) return;

    const promoItems = produse.filter(p => p.promo);
    const sections = [
        { title: 'Arsenal Royal Purple', desc: 'Reduceri masive la cele mai dorite skin-uri din CS2 si Valorant. Echipaza-te cu stil inainte de turneu.', items: promoItems.filter(p => p.tip === 'Skin'), tag: 'Eveniment Skin-uri' },
        { title: 'Pachete de Progres', desc: 'Economiseste pana la 20% la Battle Pass-uri si abonamente lunare. Timpul tau conteaza, profita acum.', items: promoItems.filter(p => p.tip === 'Pass' || p.tip === 'Abonament'), tag: 'Sezonier', cardClass: 'promo-card-progress' }
    ];

    container.innerHTML = sections.map(section => `
        <div class="promo-group-wrapper">
            <div class="big-promo-card ${section.cardClass || ''}">
                <div class="promo-info">
                    <span class="promo-tag">${section.tag}</span><h2>${section.title}</h2><p>${section.desc}</p>
                    <div class="promo-timer"><span>Expira in:</span><div class="timer-box">02d</div><div class="timer-box">14h</div><div class="timer-box">35m</div></div>
                </div>
            </div>
            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4 promo-products-row">
                ${section.items.map(item => {
                    const inCart = LootCart.isInCart(item.id);
                    return `<div class="col"><div class="premium-card">
                        <div class="card-discount-badge">-15% Ofertă</div>
                        <div class="card-visual" onclick="location.href='produs.html?id=${item.id}'">${renderVisual(item)}</div>
                        <div class="card-info"><span class="card-meta">${item.joc} &bull; ${item.tip}</span><h3 class="card-title">${item.nume}</h3>
                        <div class="card-footer"><span class="price-tag">${item.pret} MDL</span>
                        <button class="buy-btn-icon ${inCart ? 'is-in-cart' : ''}" onclick="buyItem(${item.id}); event.stopPropagation();"><i data-lucide="shopping-cart" style="width:18px; height:18px;"></i></button>
                        </div></div></div></div>`;
                }).join('')}
            </div>
        </div>
    `).join('');

    if (window.lucide) window.lucide.createIcons();
}

function buyItem(id) {
    const selectedProduct = produse.find(p => p.id === id);
    if (!selectedProduct) return;
    LootCart.addItem(id, 1);
    LootCart.updateNavbarCounters();
    LootCart.showToast(`Adăugat în coș: ${selectedProduct.nume}`);
    renderPromotions();
}
