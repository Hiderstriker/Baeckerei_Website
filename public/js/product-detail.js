let currentProduct = null;
let quantity = 1;

async function loadProduct() {
  const id = new URLSearchParams(window.location.search).get('id');
  if (!id) {
    document.getElementById('productContent').innerHTML =
      '<div class="empty-state"><h3>Kein Produkt angegeben.</h3><a href="/products.html" class="btn btn-primary" style="margin-top:1rem;">Zurück zur Übersicht</a></div>';
    return;
  }
  try {
    const product = await API.get('/products/' + id);
    currentProduct = product;
    document.title = product.name + ' – Bäckerei Goldkruste';
    document.getElementById('breadcrumbName').textContent = product.name;
    renderProduct(product);
  } catch {
    document.getElementById('productContent').innerHTML =
      '<div class="empty-state"><h3>Produkt nicht gefunden.</h3><a href="/products.html" class="btn btn-primary" style="margin-top:1rem;">Zurück zur Übersicht</a></div>';
  }
}

function renderProduct(p) {
  const allergenList = p.allergens.join(', ');
  document.getElementById('productContent').innerHTML = `
    <div class="product-detail-layout">
      <div class="product-detail-image">
        <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div style="display:none;align-items:center;justify-content:center;width:100%;height:100%;font-size:6rem;">
          ${productEmoji(p.category)}
        </div>
      </div>
      <div class="product-detail-info">
        <div class="product-category">${escapeHtml(p.category)}</div>
        <h1>${escapeHtml(p.name)}</h1>
        <div class="product-badges" style="margin:0.75rem 0;">
          ${!p.available ? '<span class="badge badge-unavailable">Ausverkauft</span>' : '<span class="badge" style="background:#e4f7e8;color:#27ae60;">Verfügbar</span>'}
          ${p.seasonal ? '<span class="badge">Saisonal</span>' : ''}
          ${p.badges.map(b => `<span class="badge">${escapeHtml(b)}</span>`).join('')}
        </div>
        <div class="product-detail-price">${formatPrice(p.price)}</div>
        <p style="color:var(--text-light);margin-bottom:1.5rem;">${escapeHtml(p.description)}</p>

        <table class="info-table">
          <tr><td>Gewicht</td><td>${escapeHtml(p.weight)}</td></tr>
          <tr><td>Inhaltsstoffe</td><td>${escapeHtml(p.ingredients)}</td></tr>
          <tr><td>Allergene</td><td>${escapeHtml(allergenList)}</td></tr>
          <tr><td>Haltbarkeit</td><td>${escapeHtml(p.shelf_life)}</td></tr>
          <tr><td>Lagerung</td><td>${escapeHtml(p.storage)}</td></tr>
        </table>

        ${p.available ? `
        <div class="quantity-control">
          <button class="qty-btn" onclick="changeQty(-1)">−</button>
          <span class="qty-display" id="qtyDisplay">1</span>
          <button class="qty-btn" onclick="changeQty(1)">+</button>
          <span style="color:var(--text-light);font-size:0.9rem;">Stück</span>
        </div>
        <div style="display:flex;gap:0.75rem;flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" onclick="addToCart()">In den Warenkorb</button>
          <a href="/products.html" class="btn btn-secondary btn-lg">Zurück</a>
        </div>
        <div id="cartMessage" class="alert alert-success" style="display:none;margin-top:1rem;">
          Produkt wurde in den Warenkorb gelegt!
        </div>
        ` : `
        <div class="alert alert-warning">Dieses Produkt ist derzeit ausverkauft.</div>
        <a href="/products.html" class="btn btn-secondary">Zurück zur Übersicht</a>
        `}
      </div>
    </div>
  `;
}

function changeQty(delta) {
  quantity = Math.max(1, Math.min(99, quantity + delta));
  document.getElementById('qtyDisplay').textContent = quantity;
}

function addToCart() {
  if (!currentProduct) return;
  Cart.add(currentProduct, quantity);
  const msg = document.getElementById('cartMessage');
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 3000);
}

document.addEventListener('DOMContentLoaded', loadProduct);
