function resolveImagePath(imgValue) {
  if (!imgValue || typeof imgValue !== 'string') return '';
  if (/^(https?:)?\/\//i.test(imgValue) || imgValue.startsWith('data:')) return imgValue;
  if (imgValue.startsWith('../')) return imgValue;
  if (imgValue.startsWith('images/')) return `../${imgValue}`;
  return imgValue;
}

function initials(name) {
  return (name || 'PR').split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();
}

function renderCart() {
  const container = document.getElementById('cart-items-container');
  const empty = document.getElementById('cart-empty-state');
  const items = LootCart.getDetailedCart(produse);

  if (!container) return;
  if (items.length === 0) {
    container.innerHTML = '';
    empty?.classList.remove('d-none');
    updateSummary(items);
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  empty?.classList.add('d-none');

  container.innerHTML = items.map(item => {
        const img = resolveImagePath(item.img);
    return `
      <div class="cart-item-card" data-id="${item.id}">
        <div class="item-image-area">
          <div class="item-placeholder-img cyan-glow"><img src="${img}" alt="${item.nume}" class="cart-product-img" onerror="this.style.display='none'; this.parentElement.innerText='${initials(item.nume)}';"></div>
        </div>
        <div class="item-details-area">
          <div>
            <span class="item-game-micro">${item.joc}</span>
            <span class="item-category-micro">${item.tip.toUpperCase()} / DIGITAL</span>
            <h3 class="item-title">${item.nume}</h3>
            <p class="item-stock-status text-success"><span class="dot-live"></span> Disponibil imediat</p>
          </div>
        </div>
        <div class="item-quantity-area">
          <div class="quantity-controller">
            <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}"><i data-lucide="minus"></i></button>
            <input type="text" class="qty-input" value="${item.qty}" readonly>
            <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}"><i data-lucide="plus"></i></button>
          </div>
        </div>
        <div class="item-price-area">
          <span class="price-label">PREȚ TOTAL</span>
          <span class="price-value">${item.subtotal} MDL</span>
          <small class="unit-price-note">${item.pret} MDL / buc</small>
        </div>
        <div class="item-actions-area">
          <button class="btn-remove-item" title="Elimină din coș" data-action="remove" data-id="${item.id}"><i data-lucide="trash-2"></i></button>
        </div>
      </div>`;
  }).join('');

  updateSummary(items);
  if (window.lucide) window.lucide.createIcons();
}

function updateSummary(items) {
  const subtotal = items.reduce((s, it) => s + it.subtotal, 0);
  const fee = items.length > 0 ? Math.max(12, Math.round(subtotal * 0.025)) : 0;
  const total = subtotal + fee;

  document.getElementById('summary-subtotal').innerText = `${subtotal} MDL`;
  document.getElementById('summary-fee').innerText = `${fee} MDL`;
  document.getElementById('summary-total').innerText = `${total} MDL`;
}

function bindCartActions() {
  const container = document.getElementById('cart-items-container');
  if (!container) return;

  container.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;

    const id = Number(btn.dataset.id);
    const action = btn.dataset.action;
    const current = LootCart.getItems().find(it => it.id === id)?.qty || 1;

    if (action === 'inc') LootCart.setQty(id, current + 1);
    if (action === 'dec') LootCart.setQty(id, current - 1);
    if (action === 'remove') LootCart.removeItem(id);

    LootCart.updateNavbarCounters();
    renderCart();
  });
}

function initCheckoutModal() {
  const modal = document.getElementById('checkout-modal');
  const openBtn = document.getElementById('checkout-btn');
  const cancelBtn = document.getElementById('checkout-cancel');
  const cancelTopBtn = document.getElementById('checkout-cancel-top');
  const form = document.getElementById('checkout-form');

  const open = () => {
    if (LootCart.getTotalCount() === 0) {
      LootCart.showToast('Coșul este gol.');
      return;
    }
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  };

  const close = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
  };

  openBtn?.addEventListener('click', open);
  cancelBtn?.addEventListener('click', close);
  cancelTopBtn?.addEventListener('click', close);
  modal?.addEventListener('click', (e) => { if (e.target === modal) close(); });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.reportValidity();
      return;
    }

    LootCart.clear();
    LootCart.updateNavbarCounters();
    close();
    renderCart();
    LootCart.showToast('Comandă finalizată cu succes. Mulțumim!');

    setTimeout(() => { window.location.href = '../index.html'; }, 1200);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  LootCart.updateNavbarCounters();
  renderCart();
  bindCartActions();
  initCheckoutModal();
});
