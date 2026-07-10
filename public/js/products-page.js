const activeFilters = {
  search: '',
  categories: new Set(),
  allergens: new Set(),
  sort: ''
};

function applyFilters() {
  const grid = document.getElementById('productsGrid');
  const wrappers = Array.from(grid.querySelectorAll('.product-card-wrapper'));
  const search = activeFilters.search.toLowerCase();

  wrappers.forEach(w => {
    const name = w.dataset.name;
    const category = w.dataset.category;
    const cardAllergens = w.dataset.allergens ? w.dataset.allergens.split(',').map(s => s.trim()) : [];

    let show = true;
    if (search && !name.includes(search)) show = false;
    if (activeFilters.categories.size > 0 && !activeFilters.categories.has(category)) show = false;
    if (activeFilters.allergens.size > 0 && cardAllergens.some(a => activeFilters.allergens.has(a))) show = false;

    w.hidden = !show;
  });

  let visible = wrappers.filter(w => !w.hidden);
  let hidden = wrappers.filter(w => w.hidden);

  if (activeFilters.sort === 'price_asc') visible.sort((a, b) => parseFloat(a.dataset.price) - parseFloat(b.dataset.price));
  else if (activeFilters.sort === 'price_desc') visible.sort((a, b) => parseFloat(b.dataset.price) - parseFloat(a.dataset.price));
  else if (activeFilters.sort === 'name') visible.sort((a, b) => a.dataset.name.localeCompare(b.dataset.name));

  [...visible, ...hidden].forEach(w => grid.appendChild(w));

  const count = visible.length;
  document.getElementById('resultsInfo').textContent = count + ' Produkt' + (count !== 1 ? 'e' : '') + ' gefunden';
  document.getElementById('emptyFilter').style.display = count === 0 ? 'block' : 'none';

  renderActiveFilterBar();
}

function renderActiveFilterBar() {
  const bar = document.getElementById('activeFilterBar');
  bar.innerHTML = '';

  activeFilters.categories.forEach(c => {
    bar.appendChild(makeTag('Kategorie: ' + c, () => {
      activeFilters.categories.delete(c);
      document.querySelector(`.filter-chip[data-type="category"][data-value="${c}"]`).classList.remove('active');
      applyFilters();
    }));
  });

  activeFilters.allergens.forEach(a => {
    bar.appendChild(makeTag('Ohne: ' + a, () => {
      activeFilters.allergens.delete(a);
      document.querySelector(`.filter-chip[data-type="allergen"][data-value="${a}"]`).classList.remove('active');
      applyFilters();
    }));
  });

  if (activeFilters.search) {
    bar.appendChild(makeTag('Suche: ' + activeFilters.search, () => {
      activeFilters.search = '';
      document.getElementById('searchInput').value = '';
      applyFilters();
    }));
  }
}

function makeTag(label, onRemove) {
  const tag = document.createElement('span');
  tag.className = 'active-tag';
  tag.innerHTML = escapeHtml(label) + ' <button class="active-tag-remove" title="Entfernen">×</button>';
  tag.querySelector('button').addEventListener('click', onRemove);
  return tag;
}

document.addEventListener('DOMContentLoaded', () => {
  let debounce;
  document.getElementById('searchInput').addEventListener('input', e => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      activeFilters.search = e.target.value.trim();
      applyFilters();
    }, 300);
  });

  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const type = chip.dataset.type;
      const value = chip.dataset.value;
      const set = type === 'category' ? activeFilters.categories : activeFilters.allergens;

      if (set.has(value)) {
        set.delete(value);
        chip.classList.remove('active');
      } else {
        set.add(value);
        chip.classList.add('active');
      }
      applyFilters();
    });
  });

  document.getElementById('sortSelect').addEventListener('change', e => {
    activeFilters.sort = e.target.value;
    applyFilters();
  });

  document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    activeFilters.search = '';
    activeFilters.categories.clear();
    activeFilters.allergens.clear();
    activeFilters.sort = '';
    document.getElementById('searchInput').value = '';
    document.getElementById('sortSelect').value = '';
    document.querySelectorAll('.filter-chip.active').forEach(c => c.classList.remove('active'));
    applyFilters();
  });
});
