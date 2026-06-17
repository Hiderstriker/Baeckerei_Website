const NAV_LINKS = [
  { href: '/', label: 'Startseite' },
  { href: '/products.html', label: 'Produkte' },
  { href: '/seasonal.html', label: 'Saison' },
  { href: '/about.html', label: 'Über uns' },
  { href: '/locations.html', label: 'Standorte' },
  { href: '/contact.html', label: 'Kontakt' }
];

async function initComponents() {
  renderNav();
  renderFooter();
  await loadAuthState();
  Cart.updateBadge();
}

function renderNav() {
  const currentPath = window.location.pathname;
  const linksHtml = NAV_LINKS.map(l =>
    `<li><a href="${l.href}" class="${currentPath === l.href || (l.href !== '/' && currentPath.startsWith(l.href.replace('.html',''))) ? 'active' : ''}">${escapeHtml(l.label)}</a></li>`
  ).join('');

  const nav = document.createElement('nav');
  nav.className = 'navbar';
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="/" class="nav-logo">Bäckerei Goldkruste</a>
      <button class="hamburger" id="hamburger" aria-label="Menü">
        <span></span><span></span><span></span>
      </button>
      <ul class="nav-links" id="navLinks">${linksHtml}</ul>
      <div class="nav-actions">
        <a href="/order.html" class="cart-btn" title="Warenkorb">
          🛒 <span class="cart-count hidden">0</span>
        </a>
        <div id="authAction"></div>
      </div>
    </div>
  `;
  document.body.insertBefore(nav, document.body.firstChild);

  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <div class="nav-logo">Bäckerei Goldkruste</div>
        <p>Traditionelles Handwerk seit 1952. Täglich frisch gebacken mit Leidenschaft und besten Zutaten.</p>
      </div>
      <div class="footer-col">
        <h4>Navigation</h4>
        <ul>
          <li><a href="/">Startseite</a></li>
          <li><a href="/products.html">Produkte</a></li>
          <li><a href="/seasonal.html">Saisonales</a></li>
          <li><a href="/about.html">Über uns</a></li>
          <li><a href="/locations.html">Standorte</a></li>
          <li><a href="/jobs.html">Stellenangebote</a></li>
          <li><a href="/contact.html">Kontakt</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Rechtliches</h4>
        <ul>
          <li><a href="/impressum.html">Impressum</a></li>
          <li><a href="/datenschutz.html">Datenschutz</a></li>
          <li><a href="/agb.html">AGB</a></li>
        </ul>
        <h4 style="margin-top:1rem;">Kontakt</h4>
        <ul>
          <li><a href="mailto:info@baeckerei-goldkruste.de">info@baeckerei-goldkruste.de</a></li>
          <li><a href="tel:+498912345">+49 89 123456</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} Bäckerei Goldkruste. Alle Rechte vorbehalten.</span>
      <span><a href="/impressum.html">Impressum</a> · <a href="/datenschutz.html">Datenschutz</a> · <a href="/agb.html">AGB</a></span>
    </div>
  `;
  document.body.appendChild(footer);
}

async function loadAuthState() {
  try {
    const data = await API.get('/auth/me');
    renderAuthAction(data.user);
  } catch {
    renderAuthAction(null);
  }
}

function renderAuthAction(user) {
  const el = document.getElementById('authAction');
  if (!el) return;
  if (user) {
    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.5rem;">
        ${user.role === 'admin' ? `<a href="/admin.html" class="btn btn-sm btn-accent">Admin</a>` : ''}
        <span style="font-size:0.85rem;color:var(--text-light);display:none;" class="desktop-only">Hallo, ${escapeHtml(user.name)}</span>
        <button onclick="logout()" class="btn btn-sm btn-secondary">Abmelden</button>
      </div>`;
  } else {
    el.innerHTML = `<a href="/login.html" class="btn btn-sm btn-primary">Anmelden</a>`;
  }
}

async function logout() {
  try {
    await API.post('/auth/logout');
  } finally {
    window.location.href = '/';
  }
}

document.addEventListener('DOMContentLoaded', initComponents);
