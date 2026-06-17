let currentStep = 1;
let currentUser = null;
let locations = [];

const STEPS = [
  { label: 'Warenkorb' },
  { label: 'Abholung' },
  { label: 'Bezahlung' },
  { label: 'Bestätigung' }
];

function renderStepIndicator() {
  document.getElementById('stepIndicator').innerHTML = STEPS.map((s, i) => {
    const n = i + 1;
    const cls = n === currentStep ? 'active' : n < currentStep ? 'done' : '';
    const line = i < STEPS.length - 1 ? '<div class="step-line"></div>' : '';
    return `
      <div class="step ${cls}">
        <div class="step-num">${n < currentStep ? '✓' : n}</div>
        <div class="step-label">${escapeHtml(s.label)}</div>
      </div>${line}`;
  }).join('');
}

function goStep(n) {
  if (n === 2) {
    if (Cart.count() === 0) return;
  }
  if (n === 3) {
    const loc = document.getElementById('locationSelect').value;
    const date = document.getElementById('pickupDate').value;
    const time = document.getElementById('pickupTime').value;
    const err = document.getElementById('step2Error');
    if (!loc || !date || !time) {
      err.textContent = 'Bitte alle Felder ausfüllen.';
      err.style.display = 'block';
      return;
    }
    err.style.display = 'none';
    renderOrderSummaryDetail();
  }
  document.querySelectorAll('.step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('step' + n).classList.add('active');
  currentStep = n;
  renderStepIndicator();
  document.querySelector('.page-wrapper').scrollIntoView({ behavior: 'smooth' });
}

function renderCart() {
  const items = Cart.get();
  const cartDiv = document.getElementById('cartItems');
  cartDiv.innerHTML = items.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}"
          onerror="this.style.display='none';this.parentElement.textContent='${productEmoji(item.category)}'">
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${escapeHtml(item.name)}</div>
        <div class="cart-item-price">${formatPrice(item.price)} / Stück</div>
      </div>
      <div class="cart-item-qty">
        <button class="qty-btn" onclick="cartQty('${escapeHtml(item.id)}', ${item.quantity - 1})">−</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" onclick="cartQty('${escapeHtml(item.id)}', ${item.quantity + 1})">+</button>
        <button class="btn btn-sm btn-danger" onclick="cartRemove('${escapeHtml(item.id)}')">×</button>
      </div>
    </div>
  `).join('');
  document.getElementById('cartTotal').textContent = formatPrice(Cart.total());
  renderSidebar();
}

function cartQty(id, qty) {
  if (qty <= 0) {
    Cart.remove(id);
  } else {
    Cart.updateQty(id, qty);
  }
  renderCart();
  checkCartEmpty();
}

function cartRemove(id) {
  Cart.remove(id);
  renderCart();
  checkCartEmpty();
}

function renderSidebar() {
  const items = Cart.get();
  document.getElementById('summaryItems').innerHTML = items.map(i =>
    `<div class="summary-line"><span>${escapeHtml(i.name)} ×${i.quantity}</span><span>${formatPrice(i.price * i.quantity)}</span></div>`
  ).join('');
  document.getElementById('summaryTotal').textContent = formatPrice(Cart.total());
}

function renderOrderSummaryDetail() {
  const locSel = document.getElementById('locationSelect');
  const locName = locSel.options[locSel.selectedIndex].text;
  const date = document.getElementById('pickupDate').value;
  const time = document.getElementById('pickupTime').value;
  document.getElementById('orderSummaryDetail').innerHTML = `
    <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
      ${Cart.get().map(i => `
        <tr>
          <td style="padding:0.3rem 0;">${escapeHtml(i.name)}</td>
          <td style="padding:0.3rem 0;text-align:right;">×${i.quantity} = ${formatPrice(i.price * i.quantity)}</td>
        </tr>`).join('')}
      <tr style="border-top:2px solid var(--weizen);font-weight:700;font-family:'Bree Serif',serif;color:var(--kruste);">
        <td style="padding:0.5rem 0;">Gesamt</td>
        <td style="padding:0.5rem 0;text-align:right;">${formatPrice(Cart.total())}</td>
      </tr>
    </table>
    <div style="margin-top:1rem;font-size:0.9rem;color:var(--text-light);">
      <div><strong style="color:var(--text);">Filiale:</strong> ${escapeHtml(locName)}</div>
      <div><strong style="color:var(--text);">Abholdatum:</strong> ${escapeHtml(date)}</div>
      <div><strong style="color:var(--text);">Abholzeit:</strong> ${escapeHtml(time)} Uhr</div>
    </div>
  `;
}

async function submitOrder(paymentMethod) {
  const locSel = document.getElementById('locationSelect');
  const locationId = locSel.value;
  const locationName = locSel.options[locSel.selectedIndex].text;
  const pickupDate = document.getElementById('pickupDate').value;
  const pickupTime = document.getElementById('pickupTime').value;

  try {
    const order = await API.post('/orders', {
      items: Cart.get(),
      locationId,
      locationName,
      pickupDate,
      pickupTime,
      paymentMethod
    });
    Cart.clear();

    const paymentText = paymentMethod === 'paypal'
      ? 'Deine PayPal-Zahlung wurde verarbeitet.'
      : 'Du zahlst bei Abholung per Rechnung.';

    document.getElementById('confirmMsg').textContent =
      `Bestellnummer: ${order.id}. ${paymentText}`;
    document.getElementById('confirmDetails').innerHTML = `
      <table style="width:100%;font-size:0.9rem;border-collapse:collapse;">
        <tr><td style="padding:0.3rem 0;color:var(--text-light);">Filiale</td><td style="padding:0.3rem 0;">${escapeHtml(locationName)}</td></tr>
        <tr><td style="padding:0.3rem 0;color:var(--text-light);">Abholdatum</td><td style="padding:0.3rem 0;">${escapeHtml(pickupDate)}</td></tr>
        <tr><td style="padding:0.3rem 0;color:var(--text-light);">Abholzeit</td><td style="padding:0.3rem 0;">${escapeHtml(pickupTime)} Uhr</td></tr>
        <tr><td style="padding:0.3rem 0;color:var(--text-light);">Zahlung</td><td style="padding:0.3rem 0;">${paymentMethod === 'paypal' ? 'PayPal' : 'Rechnung'}</td></tr>
        <tr style="font-weight:700;color:var(--kruste);">
          <td style="padding:0.5rem 0;border-top:1px solid var(--weizen-light);">Gesamt</td>
          <td style="padding:0.5rem 0;border-top:1px solid var(--weizen-light);">${formatPrice(order.totalPrice)}</td>
        </tr>
      </table>
    `;

    document.getElementById('sidebarSummary').style.display = 'none';
    goStep(4);
  } catch (e) {
    alert(e.message || 'Fehler beim Aufgeben der Bestellung.');
  }
}

function checkCartEmpty() {
  if (Cart.count() === 0) {
    document.getElementById('orderFlow').style.display = 'none';
    document.getElementById('emptyCart').style.display = 'block';
  }
}

async function loadLocations() {
  try {
    locations = await API.get('/locations');
    const sel = document.getElementById('locationSelect');
    locations.forEach(l => {
      const opt = document.createElement('option');
      opt.value = l.id;
      opt.textContent = l.name + ' – ' + l.address;
      sel.appendChild(opt);
    });
  } catch {}
}

function setMinDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById('pickupDate').min = tomorrow.toISOString().split('T')[0];
  document.getElementById('pickupDate').value = tomorrow.toISOString().split('T')[0];
}

async function init() {
  try {
    const data = await API.get('/auth/me');
    currentUser = data.user;
    if (!currentUser) {
      document.getElementById('loginRequired').style.display = 'block';
      return;
    }
  } catch {
    document.getElementById('loginRequired').style.display = 'block';
    return;
  }

  if (Cart.count() === 0) {
    document.getElementById('emptyCart').style.display = 'block';
    return;
  }

  document.getElementById('orderFlow').style.display = 'block';
  await loadLocations();
  setMinDate();
  renderCart();
  renderStepIndicator();
  document.getElementById('step1').classList.add('active');
}

document.addEventListener('DOMContentLoaded', init);
