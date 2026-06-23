document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('submitBtn');
    const err = document.getElementById('formError');
    const suc = document.getElementById('formSuccess');
    err.style.display = 'none';
    suc.style.display = 'none';
    btn.disabled = true;
    btn.textContent = 'Wird gesendet...';
    try {
      await API.post('/contact', {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
      });
      suc.textContent = 'Vielen Dank! Deine Nachricht wurde gesendet. Wir melden uns bald.';
      suc.style.display = 'block';
      form.reset();
    } catch (ex) {
      err.textContent = ex.message || 'Fehler beim Senden. Bitte versuche es erneut.';
      err.style.display = 'block';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Nachricht senden';
    }
  });
});
