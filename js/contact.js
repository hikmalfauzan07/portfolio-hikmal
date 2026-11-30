export function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.noValidate = true;
  form.querySelectorAll('input, textarea').forEach((field) => {
    field.setAttribute('aria-invalid', 'false');
  });

  const status = form.querySelector('[data-form-status]');
  form.addEventListener('submit', () => {
    if (!status || !form.checkValidity()) return;
    status.textContent = 'Opening your email app. The message is not sent until you send it there.';
  });
}
