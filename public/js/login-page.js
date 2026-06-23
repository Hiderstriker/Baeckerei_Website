const redirect = window.__REDIRECT__ || '/';

function showRegister() {
  document.getElementById('loginPanel').style.display = 'none';
  document.getElementById('registerPanel').style.display = 'block';
}
function showLogin() {
  document.getElementById('registerPanel').style.display = 'none';
  document.getElementById('loginPanel').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('showRegisterLink').addEventListener('click', (e) => { e.preventDefault(); showRegister(); });
  document.getElementById('showLoginLink').addEventListener('click', (e) => { e.preventDefault(); showLogin(); });

  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('loginBtn');
    const err = document.getElementById('loginError');
    err.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Wird angemeldet...';
    try {
      await API.post('/auth/login', {
        email: document.getElementById('loginEmail').value,
        password: document.getElementById('loginPassword').value
      });
      window.location.href = redirect;
    } catch (ex) {
      err.textContent = ex.message || 'Anmeldung fehlgeschlagen.';
      err.style.display = 'block';
      btn.disabled = false;
      btn.textContent = 'Anmelden';
    }
  });

  document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('regBtn');
    const err = document.getElementById('regError');
    err.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Konto wird erstellt...';
    try {
      await API.post('/auth/register', {
        name: document.getElementById('regName').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value
      });
      window.location.href = redirect;
    } catch (ex) {
      err.textContent = ex.message || 'Registrierung fehlgeschlagen.';
      err.style.display = 'block';
      btn.disabled = false;
      btn.textContent = 'Konto erstellen';
    }
  });
});
