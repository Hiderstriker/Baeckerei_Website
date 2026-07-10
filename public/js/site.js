function initSite() {
  Cart.updateBadge();

  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      try {
        await API.post('/auth/logout');
        Cart.clear();
      } finally {
        window.location.href = '/';
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', initSite);
