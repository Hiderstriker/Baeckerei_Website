let editingId = null;
let allProducts = [];

async function checkAdmin() {
  try {
    const data = await API.get('/auth/me');
    if (!data.user || data.user.role !== 'admin') {
      document.getElementById('accessDenied').style.display = 'block';
      return;
    }
    document.getElementById('adminPanel').style.display = 'block';
    loadProducts();
  } catch {
    document.getElementById('accessDenied').style.display = 'block';
  }
}

async function loadProducts() {
  try {
    allProducts = await API.get('/products');
    renderTable(allProducts);
  } catch {
    showMsg('Fehler beim Laden der Produkte.', 'error');
  }
}

function renderTable(products) {
  document.getElementById('productsTableBody').innerHTML = products.map(p => `
    <tr>
      <td>
        <div style="width:48px;height:48px;border-radius:6px;background:var(--weizen-light);overflow:hidden;display:flex;align-items:center;justify-content:center;font-size:1.5rem;">
          <img src="${escapeHtml(p.image)}" alt="" style="width:100%;height:100%;object-fit:cover;"
            onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
          <span style="display:none">${productEmoji(p.category)}</span>
        </div>
      </td>
      <td><strong>${escapeHtml(p.name)}</strong></td>
      <td>${escapeHtml(p.category)}</td>
      <td>${formatPrice(p.price)}</td>
      <td>${escapeHtml(p.weight)}</td>
      <td>
        <span style="color:${p.available ? '#27ae60' : '#c0392b'};font-weight:700;">
          ${p.available ? 'Ja' : 'Nein'}
        </span>
      </td>
      <td>${p.seasonal ? 'Ja' : 'Nein'}</td>
      <td>
        <div style="display:flex;gap:0.4rem;">
          <button class="btn btn-sm btn-secondary" onclick="openEditModal('${escapeHtml(p.id)}')">Bearbeiten</button>
          <button class="btn btn-sm btn-danger" onclick="deleteProduct('${escapeHtml(p.id)}','${escapeHtml(p.name)}')">Löschen</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function openAddModal() {
  editingId = null;
  document.getElementById('modalTitle').textContent = 'Produkt hinzufügen';
  document.getElementById('productForm').reset();
  document.getElementById('fAvailable').checked = true;
  document.getElementById('modalError').style.display = 'none';
  document.getElementById('productModal').classList.add('open');
}

function openEditModal(id) {
  const p = allProducts.find(p => p.id === id);
  if (!p) return;
  editingId = id;
  document.getElementById('modalTitle').textContent = 'Produkt bearbeiten';
  document.getElementById('fName').value = p.name;
  document.getElementById('fCategory').value = p.category;
  document.getElementById('fPrice').value = p.price;
  document.getElementById('fWeight').value = p.weight;
  document.getElementById('fDescription').value = p.description || '';
  document.getElementById('fIngredients').value = p.ingredients || '';
  document.getElementById('fAllergens').value = (p.allergens || []).join(', ');
  document.getElementById('fBadges').value = (p.badges || []).join(', ');
  document.getElementById('fShelfLife').value = p.shelf_life || '';
  document.getElementById('fStorage').value = p.storage || '';
  document.getElementById('fImage').value = p.image || '';
  document.getElementById('fAvailable').checked = p.available;
  document.getElementById('fSeasonal').checked = p.seasonal;
  document.getElementById('modalError').style.display = 'none';
  document.getElementById('productModal').classList.add('open');
}

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
}

async function saveProduct() {
  const btn = document.getElementById('saveBtn');
  const err = document.getElementById('modalError');
  err.style.display = 'none';

  const name = document.getElementById('fName').value.trim();
  const price = parseFloat(document.getElementById('fPrice').value);
  if (!name || isNaN(price)) {
    err.textContent = 'Name und Preis sind Pflichtfelder.';
    err.style.display = 'block';
    return;
  }

  const data = {
    name,
    category: document.getElementById('fCategory').value,
    price,
    weight: document.getElementById('fWeight').value.trim(),
    description: document.getElementById('fDescription').value.trim(),
    ingredients: document.getElementById('fIngredients').value.trim(),
    allergens: document.getElementById('fAllergens').value.split(',').map(s => s.trim()).filter(Boolean),
    badges: document.getElementById('fBadges').value.split(',').map(s => s.trim()).filter(Boolean),
    shelf_life: document.getElementById('fShelfLife').value.trim(),
    storage: document.getElementById('fStorage').value.trim(),
    image: document.getElementById('fImage').value.trim(),
    available: document.getElementById('fAvailable').checked,
    seasonal: document.getElementById('fSeasonal').checked
  };

  btn.disabled = true;
  try {
    if (editingId) {
      await API.put('/products/' + editingId, data);
      showMsg('Produkt aktualisiert.', 'success');
    } else {
      await API.post('/products', data);
      showMsg('Produkt hinzugefügt.', 'success');
    }
    closeModal();
    loadProducts();
  } catch (e) {
    err.textContent = e.message || 'Fehler beim Speichern.';
    err.style.display = 'block';
  } finally {
    btn.disabled = false;
  }
}

async function deleteProduct(id, name) {
  if (!confirm(`Produkt "${name}" wirklich löschen?`)) return;
  try {
    await API.delete('/products/' + id);
    showMsg(`"${name}" wurde gelöscht.`, 'success');
    loadProducts();
  } catch (e) {
    showMsg(e.message || 'Fehler beim Löschen.', 'error');
  }
}

function showMsg(text, type) {
  const el = document.getElementById('adminMessage');
  el.className = 'alert alert-' + (type === 'error' ? 'error' : 'success');
  el.textContent = text;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

document.getElementById('productModal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('productModal')) closeModal();
});

document.addEventListener('DOMContentLoaded', checkAdmin);
