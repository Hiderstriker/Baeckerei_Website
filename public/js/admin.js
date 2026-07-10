let editingId = null;
let allProducts = window.__PRODUCTS__ || [];

function renderTable(products) {
  document.getElementById('productsTableBody').innerHTML = products.map(p => `
    <tr>
      <td>
        <div style="width:48px;height:48px;border-radius:6px;background:var(--weizen-light);overflow:hidden;">
          <img src="${escapeHtml(p.image)}" alt="" style="width:100%;height:100%;object-fit:cover;">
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
          <button class="btn btn-sm btn-secondary js-edit" data-id="${escapeHtml(p.id)}">Bearbeiten</button>
          <button class="btn btn-sm btn-danger js-delete" data-id="${escapeHtml(p.id)}" data-name="${escapeHtml(p.name)}">Löschen</button>
        </div>
      </td>
    </tr>
  `).join('');
  bindRowEvents();
}

function bindRowEvents() {
  document.querySelectorAll('.js-edit').forEach(btn => {
    btn.addEventListener('click', () => openEditModal(btn.dataset.id));
  });
  document.querySelectorAll('.js-delete').forEach(btn => {
    btn.addEventListener('click', () => deleteProduct(btn.dataset.id, btn.dataset.name));
  });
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
  document.getElementById('fPerfectTimeTitle').value = (p.perfect_for_time && p.perfect_for_time.title) || '';
  document.getElementById('fPerfectTimeText').value = (p.perfect_for_time && p.perfect_for_time.text) || '';
  document.getElementById('fPerfectEventTitle').value = (p.perfect_for_event && p.perfect_for_event.title) || '';
  document.getElementById('fPerfectEventText').value = (p.perfect_for_event && p.perfect_for_event.text) || '';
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

  const perfectTimeTitle = document.getElementById('fPerfectTimeTitle').value.trim();
  const perfectTimeText = document.getElementById('fPerfectTimeText').value.trim();
  const perfectEventTitle = document.getElementById('fPerfectEventTitle').value.trim();
  const perfectEventText = document.getElementById('fPerfectEventText').value.trim();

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
    perfect_for_time: perfectTimeTitle ? { title: perfectTimeTitle, text: perfectTimeText } : null,
    perfect_for_event: perfectEventTitle ? { title: perfectEventTitle, text: perfectEventText } : null,
    image: document.getElementById('fImage').value.trim() || '/images/Brot.jpg',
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
    await reloadProducts();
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
    await reloadProducts();
  } catch (e) {
    showMsg(e.message || 'Fehler beim Löschen.', 'error');
  }
}

async function reloadProducts() {
  allProducts = await API.get('/products');
  renderTable(allProducts);
}

function showMsg(text, type) {
  const el = document.getElementById('adminMessage');
  el.className = 'alert alert-' + (type === 'error' ? 'error' : 'success');
  el.textContent = text;
  el.style.display = 'block';
  setTimeout(() => { el.style.display = 'none'; }, 4000);
}

async function saveHeroText() {
  const btn = document.getElementById('saveHeroBtn');
  const msg = document.getElementById('heroMessage');
  const heroTitle = document.getElementById('heroTitle').value.trim();
  const heroText = document.getElementById('heroText').value.trim();

  if (!heroTitle || !heroText) {
    msg.className = 'alert alert-error';
    msg.textContent = 'Titel und Text dürfen nicht leer sein.';
    msg.style.display = 'block';
    return;
  }

  btn.disabled = true;
  try {
    await API.put('/config', { heroTitle, heroText });
    msg.className = 'alert alert-success';
    msg.textContent = 'Startseiten-Nachricht gespeichert.';
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  } catch (e) {
    msg.className = 'alert alert-error';
    msg.textContent = e.message || 'Fehler beim Speichern.';
    msg.style.display = 'block';
  } finally {
    btn.disabled = false;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  bindRowEvents();
  document.getElementById('openAddModalBtn').addEventListener('click', openAddModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('cancelModalBtn').addEventListener('click', closeModal);
  document.getElementById('saveBtn').addEventListener('click', saveProduct);
  document.getElementById('saveHeroBtn').addEventListener('click', saveHeroText);
  document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('productModal')) closeModal();
  });
});
