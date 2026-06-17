function productCardHtml(product, darkBg = false) {
  const unavailable = !product.available;
  return `
    <div class="product-card" onclick="window.location='/product-detail.html?id=${escapeHtml(product.id)}'">
      <div class="product-image">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}"
          onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
        <span class="product-emoji" style="display:none">${productEmoji(product.category)}</span>
      </div>
      <div class="product-body">
        <div class="product-category">${escapeHtml(product.category)}</div>
        <div class="product-name">${escapeHtml(product.name)}</div>
        <div class="product-badges">
          ${unavailable ? '<span class="badge badge-unavailable">Ausverkauft</span>' : ''}
          ${product.badges.slice(0, 2).map(b => `<span class="badge">${escapeHtml(b)}</span>`).join('')}
        </div>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-weight">${escapeHtml(product.weight)}</span>
        </div>
      </div>
    </div>
  `;
}

async function loadFeatured() {
  try {
    const products = await API.get('/products');
    const featured = products.filter(p => !p.seasonal).slice(0, 4);
    document.getElementById('featuredProducts').innerHTML =
      featured.map(p => productCardHtml(p)).join('');
  } catch {
    document.getElementById('featuredProducts').innerHTML =
      '<p class="empty-state">Produkte konnten nicht geladen werden.</p>';
  }
}

async function loadSeasonal() {
  try {
    const products = await API.get('/products/seasonal');
    if (products.length === 0) {
      document.getElementById('seasonalProducts').innerHTML =
        '<p style="color:rgba(255,255,255,0.7);text-align:center;padding:2rem;">Derzeit keine saisonalen Produkte verfügbar.</p>';
      return;
    }
    document.getElementById('seasonalProducts').innerHTML =
      products.map(p => productCardHtml(p, true)).join('');
  } catch {}
}

async function loadLocationsPreview() {
  try {
    const locations = await API.get('/locations');
    document.getElementById('locationsPreview').innerHTML = locations.map(l => `
      <div class="location-card">
        <h3>${escapeHtml(l.name)}</h3>
        <p class="location-address">${escapeHtml(l.address)}</p>
        <table class="hours-table">
          ${Object.entries(l.hours).map(([day, time]) =>
            `<tr><td>${escapeHtml(day)}</td><td>${escapeHtml(time)}</td></tr>`
          ).join('')}
        </table>
        <a href="${escapeHtml(l.mapsUrl)}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">
          Google Maps
        </a>
      </div>
    `).join('');
  } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  loadFeatured();
  loadSeasonal();
  loadLocationsPreview();
});
