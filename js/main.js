function renderHomeBlocks() {
    const featuredGrid = document.getElementById('featured-grid');
    const bestSellersGrid = document.getElementById('best-sellers-grid');
    const trendingGrid = document.getElementById('trending-grid');

    if (!featuredGrid) return;

    featuredGrid.innerHTML = generateGridHTML(produse.slice(0, 4));
    bestSellersGrid.innerHTML = generateGridHTML(produse.slice(4, 8));
    trendingGrid.innerHTML = generateGridHTML(produse.slice(8, 12));

    if (window.lucide) window.lucide.createIcons();
}

function generateGridHTML(itemsList) {
    return itemsList.map(item => {
        const inCart = LootCart.isInCart(item.id);
        return `
        <div class="col">
            <div class="premium-card">
                ${item.promo ? `<div class="card-discount-badge">-15% Ofertă</div>` : ''}
                <div class="card-visual" onclick="location.href='pages/produs.html?id=${item.id}'">
                    <img src="${item.img}" alt="${item.nume}" class="product-transparent-img" />
                </div>
                <div class="card-info">
                    <span class="card-meta">${item.joc} • ${item.tip}</span>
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
}

function buyItem(id) {
    const selectedProduct = produse.find(p => p.id === id);
    if (!selectedProduct) return;
    LootCart.addItem(id, 1);
    LootCart.updateNavbarCounters();
    LootCart.showToast(`Adăugat în coș: ${selectedProduct.nume}`);
    renderHomeBlocks();
}

document.addEventListener('DOMContentLoaded', () => {
    LootCart.updateNavbarCounters();
    renderHomeBlocks();
});
