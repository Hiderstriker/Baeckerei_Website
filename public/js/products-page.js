function productCardHtml(product) {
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
          ${product.badges.slice(0, 3).map(b => `<span class="badge">${escapeHtml(b)}</span>`).join('')}
        </div>
        <div class="product-footer">
          <span class="product-price">${formatPrice(product.price)}</span>
          <span class="product-weight">${escapeHtml(product.weight)}</span>
        </div>
      </div>
    </div>
  `;
}

function renderProducts(products) {
  const grid = document.getElementById('productsGrid');
  const info = document.getElementById('resultsInfo');
  if (products.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">🔍</div>
        <h3>Keine Produkte gefunden</h3>
        <p>Versuche andere Filtereinstellungen.</p>
      </div>`;
    info.textContent = '';
    return;
  }
  info.textContent = `${products.length} Produkt${products.length !== 1 ? 'e' : ''} gefunden`;
  grid.innerHTML = products.map(productCardHtml).join('');
}

async function applyFilters() {
  const search = document.getElementById('search').value.trim();
  const category = document.getElementById('categoryFilter').value;
  const allergen = document.getElementById('allergenFilter').value;
  const sort = document.getElementById('sortFilter').value;

  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (category) params.set('category', category);
  if (allergen) params.set('allergen', allergen);
  if (sort) params.set('sort', sort);

  try {
    const products = await API.get('/products?' + params.toString());
    renderProducts(products.filter(p => !p.seasonal));
  } catch {
    document.getElementById('productsGrid').innerHTML =
      '<p class="empty-state">Fehler beim Laden der Produkte.</p>';
  }
}

function resetFilters() {
  document.getElementById('search').value = '';
  document.getElementById('categoryFilter').value = '';
  document.getElementById('allergenFilter').value = '';
  document.getElementById('sortFilter').value = '';
  applyFilters();
}

async function loadCategories() {
  try {
    const cats = await API.get('/products/categories');
    const sel = document.getElementById('categoryFilter');
    cats.forEach(c => {
      const opt = document.createElement('option');
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  loadCategories();
  applyFilters();

  let debounceTimer;
  document.getElementById('search').addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(applyFilters, 300);
  });
  document.getElementById('categoryFilter').addEventListener('change', applyFilters);
  document.getElementById('allergenFilter').addEventListener('change', applyFilters);
  document.getElementById('sortFilter').addEventListener('change', applyFilters);
});
