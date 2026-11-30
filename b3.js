'use strict';

// Alizay Baking one-page website interactions
const WHATSAPP_NUMBER = '923061919029';
const nav = document.getElementById('navigation');
const menuButton = document.getElementById('menuButton');
const backButton = document.getElementById('backButton');

function closeMenu() {
  if (!nav || !menuButton) return;
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation menu');
}


// This is a safe in-page "Back to top" control; it never unexpectedly leaves the site.
backButton?.addEventListener('click', () => {
  document.getElementById('home')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});


menuButton?.addEventListener('click', () => {
  if (!nav) return;
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
});

nav?.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// Highlight the navigation link for the visible section.
const navLinks = [...document.querySelectorAll('.navigation a[href^="#"]')];
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
    });
  }, { rootMargin: '-25% 0px -60% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

// Order inquiry opens WhatsApp with a prefilled, customer-reviewed message.
document.getElementById('orderForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const name = document.getElementById('customerName')?.value.trim();
  const phone = document.getElementById('customerPhone')?.value.trim();
  const product = document.getElementById('orderType')?.value;
  const details = document.getElementById('orderDetails')?.value.trim();
  const note = document.getElementById('formNote');
  if (!name || !product || !details) {
    note.textContent = 'Please fill in your name, treat, and order details.';
    return;
  }
  const message = [
    'Hi Alizay Baking! I would like to place an order.',
    `Name: ${name}`,
    phone ? `Phone: ${phone}` : '',
    `Product: ${product}`,
    `Order details: ${details}`
  ].filter(Boolean).join('\n');
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  // Direct navigation is more reliable than popup opening after form submission.
  window.location.href = whatsappUrl;
});

// Keep the footer year current.
const year = document.getElementById('year');
if (year) year.textContent = String(new Date().getFullYear());
