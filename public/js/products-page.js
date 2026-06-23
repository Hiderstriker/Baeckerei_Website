document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('filterForm');
  if (!form) return;

  let debounceTimer;
  document.getElementById('search').addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => form.requestSubmit(), 400);
  });
  document.getElementById('categoryFilter').addEventListener('change', () => form.requestSubmit());
  document.getElementById('allergenFilter').addEventListener('change', () => form.requestSubmit());
  document.getElementById('sortFilter').addEventListener('change', () => form.requestSubmit());
});
