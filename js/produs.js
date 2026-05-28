function resolveImagePath(imgValue) {
    if (!imgValue || typeof imgValue !== 'string') return '';
    const trimmed = imgValue.trim();
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) return trimmed;
    if (trimmed.startsWith('../')) return trimmed;
    if (trimmed.startsWith('images/')) return `../${trimmed}`;
    return trimmed;
}

function getLongDescription(product) {
    return product.descriere || product.descriereScurta || '';
}

function getProductTemplate(product) {
    const imgSrc = resolveImagePath(product.img);
    const gameUrl = `catalog.html?joc=${encodeURIComponent(product.joc)}`;
    const inCart = LootCart.isInCart(product.id);
    return `
    <nav class="cyber-breadcrumbs mb-4">
      <a href="catalog.html">Catalog</a> <i data-lucide="chevron-right" class="bread-arrow"></i>
      <a href="${gameUrl}">${product.joc}</a> <i data-lucide="chevron-right" class="bread-arrow"></i>
      <span>${product.nume}</span>
    </nav>
    <div class="row g-5">
      <div class="col-lg-5"><div class="product-image-container product-image-hover-shell">
        ${product.promo ? '<span class="card-discount-badge">-15% Ofertă</span>' : ''}
        <div class="product-main-visual cyan-glow-effect"><img src="${imgSrc}" alt="${product.nume}" class="product-detail-img"><div class="game-watermark">${product.joc.toUpperCase()}</div></div>
      </div></div>
      <div class="col-lg-7"><div class="product-meta-area"><span class="game-category-tag">${product.joc} • ${product.tip}</span><h1 class="product-main-title">${product.nume}</h1><p class="text-uppercase tracking-wider subtitle-micro">${product.descriereScurta || product.tip}</p></div>
      <div class="specs-table-container mt-4">
        <div class="specs-row"><span class="spec-label">RARITATE</span><span class="spec-value">${product.raritate || 'Standard'}</span></div>
        <div class="specs-row"><span class="spec-label">TIP ELEMENT</span><span class="spec-value">${product.tip || '-'}</span></div>
        <div class="specs-row"><span class="spec-label">METODĂ LIVRARE</span><span class="spec-value text-success">${product.livrare || 'Activare digitală'}</span></div>
        <div class="specs-row"><span class="spec-label">VALABILITATE</span><span class="spec-value">${product.valabilitate || 'Permanent'}</span></div>
        <div class="specs-row"><span class="spec-label">TIMP MEDIU DE AȘTEPTARE</span><span class="spec-value">${product.timpLivrare || '~ 1-3 minute'}</span></div>
        <div class="specs-row"><span class="spec-label">REGIUNE DE ACTIVARE</span><span class="spec-value text-cyan">${product.regiune || 'Global'}</span></div>
      </div></div>
    </div>
    <div class="row mt-5 pt-4"><div class="col-lg-12"><div class="description-section"><h2 class="section-title-cyber">DESCRIERE PRODUS</h2><div class="description-content-text"><p>${getLongDescription(product)}</p></div></div></div></div>
    `;
}

function addToCartById(productId) {
    const selectedProduct = produse.find(p => p.id === productId);
    if (!selectedProduct) return;
    LootCart.addItem(productId, 1);
    LootCart.updateNavbarCounters();
    LootCart.showToast(`Adăugat în coș: ${selectedProduct.nume}`);
    renderProductPage();
}

function renderProductPage() {
    const container = document.getElementById('product-main-content');
    if (!container) return;
    const id = Number(new URLSearchParams(window.location.search).get('id'));
    const product = produse.find(item => item.id === id);
    if (!product) {
      container.innerHTML = '<div class="py-5 text-center"><h1>Produsul nu a fost găsit</h1><p><a href="catalog.html">Înapoi la catalog</a></p></div>';
      return;
    }
    document.title = `LootZone | ${product.nume}`;
    container.innerHTML = getProductTemplate(product);
    const stickyPrice = document.getElementById('sticky-price');
    if (stickyPrice) stickyPrice.innerText = `${product.pret} MDL`;
    const addBtn = document.getElementById('sticky-add-to-cart');
    if (addBtn) {
      addBtn.classList.toggle('is-in-cart', LootCart.isInCart(product.id));
      addBtn.onclick = () => addToCartById(product.id);
    }
    if (window.lucide) window.lucide.createIcons();
}

document.addEventListener('DOMContentLoaded', () => {
    LootCart.updateNavbarCounters();
    renderProductPage();
});
