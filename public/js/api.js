const API = {
  async request(method, path, body) {
    const opts = {
      method,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'same-origin'
    };
    if (body) opts.body = JSON.stringify(body);
    const res = await fetch('/api' + path, opts);
    const data = await res.json();
    if (!res.ok) throw { status: res.status, message: data.error || 'Fehler' };
    return data;
  },
  get: (path) => API.request('GET', path),
  post: (path, body) => API.request('POST', path, body),
  put: (path, body) => API.request('PUT', path, body),
  delete: (path) => API.request('DELETE', path)
};

const Cart = {
  get() {
    return JSON.parse(localStorage.getItem('cart') || '[]');
  },
  save(items) {
    localStorage.setItem('cart', JSON.stringify(items));
    Cart.updateBadge();
  },
  add(product, quantity = 1) {
    const items = Cart.get();
    const existing = items.find(i => i.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        weight: product.weight,
        image: product.image,
        category: product.category,
        quantity
      });
    }
    Cart.save(items);
  },
  remove(productId) {
    Cart.save(Cart.get().filter(i => i.id !== productId));
  },
  updateQty(productId, quantity) {
    const items = Cart.get();
    const item = items.find(i => i.id === productId);
    if (item) item.quantity = quantity;
    Cart.save(items.filter(i => i.quantity > 0));
  },
  clear() {
    localStorage.removeItem('cart');
    Cart.updateBadge();
  },
  total() {
    return Cart.get().reduce((s, i) => s + i.price * i.quantity, 0);
  },
  count() {
    return Cart.get().reduce((s, i) => s + i.quantity, 0);
  },
  updateBadge() {
    const count = Cart.count();
    const badge = document.querySelector('.cart-count');
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle('hidden', count === 0);
    }
  }
};

function productEmoji(category) {
  const map = {
    'Brot': '🍞',
    'Brötchen': '🥐',
    'Gebäck': '🥐',
    'Torte': '🎂',
    'Kuchen': '🍰'
  };
  return map[category] || '🥖';
}

function formatPrice(price) {
  return price.toFixed(2).replace('.', ',') + ' €';
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(String(str)));
  return d.innerHTML;
}
