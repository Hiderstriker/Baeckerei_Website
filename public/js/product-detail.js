let quantity = 1;

document.addEventListener('DOMContentLoaded', () => {
  const addBtn = document.getElementById('addToCartBtn');
  if (!addBtn) return;

  const qtyDisplay = document.getElementById('qtyDisplay');
  document.getElementById('qtyMinus').addEventListener('click', () => {
    quantity = Math.max(1, quantity - 1);
    qtyDisplay.textContent = quantity;
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    quantity = Math.min(99, quantity + 1);
    qtyDisplay.textContent = quantity;
  });

  addBtn.addEventListener('click', () => {
    Cart.add(window.__PRODUCT__, quantity);
    const msg = document.getElementById('cartMessage');
    msg.style.display = 'block';
    setTimeout(() => { msg.style.display = 'none'; }, 3000);
  });
});
