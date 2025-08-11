// Simple script to handle contact form submission
const form = document.getElementById('contact-form');
const status = document.getElementById('status');
const yearSpan = document.getElementById('year');

// Set current year in footer
yearSpan.textContent = new Date().getFullYear();

form.addEventListener('submit', function (e) {
  e.preventDefault();
  status.textContent = 'Thank you! We will contact you soon.';
  form.reset();
});
