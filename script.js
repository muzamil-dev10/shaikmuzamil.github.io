// Mobile menu
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => {
  menuBtn.setAttribute('aria-expanded', navLinks.classList.toggle('open'));
});
navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuBtn.setAttribute('aria-expanded', 'false');
});

// Typing effect
const roles = ['Java Backend Developer', 'Spring Boot Enthusiast', 'CSE Student'];
const typed = document.getElementById('typed');
let role = 0, length = roles[0].length, deleting = true;
function type() {
  length += deleting ? -1 : 1;
  typed.textContent = roles[role].slice(0, length);
  let delay = deleting ? 40 : 90;
  if (!deleting && length === roles[role].length) {
    deleting = true;
    delay = 1500;
  } else if (deleting && length === 0) {
    deleting = false;
    role = (role + 1) % roles.length;
  }
  setTimeout(type, delay);
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) setTimeout(type, 1500);

// Fade sections in on scroll
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const reveal = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(s => reveal.observe(s));

  // Highlight the current section in the menu
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.querySelectorAll('a').forEach(a =>
        a.classList.toggle('active', a.hash === '#' + e.target.id));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(s => spy.observe(s));
}

// Contact form opens the visitor's email app
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const message = document.getElementById('message').value.trim();
  location.href = 'mailto:shaik.muzamil200621@gmail.com'
    + '?subject=' + encodeURIComponent('Portfolio message from ' + name)
    + '&body=' + encodeURIComponent(message);
});

document.getElementById('year').textContent = new Date().getFullYear();
