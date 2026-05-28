(function () {
  const KEY = 'lootzone_cart_v2';
  const LEGACY_KEY = 'lootzone_cart_storage';

  function load() {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      try { return JSON.parse(raw); } catch (_) { return []; }
    }

    const legacyRaw = localStorage.getItem(LEGACY_KEY);
    if (!legacyRaw) return [];

    try {
      const legacyItems = JSON.parse(legacyRaw) || [];
      const map = new Map();
      legacyItems.forEach(item => {
        if (!item || typeof item.id !== 'number') return;
        map.set(item.id, (map.get(item.id) || 0) + 1);
      });
      const migrated = Array.from(map.entries()).map(([id, qty]) => ({ id, qty }));
      save(migrated);
      localStorage.removeItem(LEGACY_KEY);
      return migrated;
    } catch (_) {
      return [];
    }
  }

  function save(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
  }

  function getItems() { return load(); }
  function getTotalCount() { return load().reduce((s, it) => s + (it.qty || 0), 0); }
  function getUniqueCount() { return load().length; }
  function isInCart(id) { return load().some(it => it.id === id); }

  function addItem(id, qty) {
    const inc = Math.max(1, Number(qty) || 1);
    const items = load();
    const hit = items.find(it => it.id === id);
    if (hit) hit.qty += inc; else items.push({ id, qty: inc });
    save(items);
    return items;
  }

  function setQty(id, qty) {
    const q = Number(qty) || 1;
    const items = load();
    const idx = items.findIndex(it => it.id === id);
    if (idx === -1) return items;
    if (q <= 0) items.splice(idx, 1); else items[idx].qty = q;
    save(items);
    return items;
  }

  function removeItem(id) {
    const items = load().filter(it => it.id !== id);
    save(items);
    return items;
  }

  function clear() { save([]); }

  function getDetailedCart(products) {
    const byId = new Map((products || []).map(p => [p.id, p]));
    return load().map(ci => {
      const p = byId.get(ci.id);
      if (!p) return null;
      return {
        ...p,
        qty: ci.qty,
        subtotal: ci.qty * p.pret
      };
    }).filter(Boolean);
  }

  function updateNavbarCounters() {
    const countElement = document.getElementById('cart-count');
    if (countElement) countElement.innerText = String(getTotalCount());
  }

  function showToast(message) {
    let wrap = document.querySelector('.lootzone-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'lootzone-toast-wrap';
      document.body.appendChild(wrap);
    }
    const toast = document.createElement('div');
    toast.className = 'lootzone-toast is-success';
    toast.textContent = message;
    wrap.appendChild(toast);
    setTimeout(() => toast.classList.add('fade-out'), 1800);
    setTimeout(() => toast.remove(), 2100);
  }

  window.LootCart = {
    getItems, getTotalCount, getUniqueCount, isInCart,
    addItem, setQty, removeItem, clear, getDetailedCart,
    updateNavbarCounters, showToast
  };
})();
