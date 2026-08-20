document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) toggle.addEventListener('click', () => { const open = nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', open); toggle.textContent = open ? '×' : '☰'; });
  document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => { nav?.classList.remove('open'); if(toggle){toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'} }));
  document.querySelectorAll('[data-booking-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault(); const data = new FormData(form); const subject = encodeURIComponent('Запит зі сайту «Щиро»');
    const body = encodeURIComponent(`Ім’я: ${data.get('name')}\nТелефон: ${data.get('phone')}\nДата й час: ${data.get('datetime')}\nКоментар: ${data.get('comment') || '—'}`);
    form.querySelector('.form-status').textContent = 'Відкриваємо ваш поштовий застосунок — залишилося лише надіслати лист.';
    window.location.href = `mailto:hello@shchyro.kyiv?subject=${subject}&body=${body}`;
  }));
});
