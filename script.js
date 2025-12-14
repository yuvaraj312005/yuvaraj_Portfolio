// script.js - handles mobile menu + contact form
// toggle mobile nav
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menu-btn');
  const nav = document.getElementById('main-nav');
  const yearSpan = document.getElementById('year');
  const form = document.getElementById('contact-form');
  const responseEl = document.getElementById('form-response');

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }

  // simple fake form handler
  if (form && responseEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // grab user input
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();

      if (!name || !email || !message) {
        responseEl.textContent = 'Please fill all fields.';
        responseEl.style.color = '#f87171';
        return;
      }

      // simulate success
      responseEl.textContent = 'Message sent successfully!';
      responseEl.style.color = '#4ade80';

      // clear form
      form.reset();
    });
  }
});
