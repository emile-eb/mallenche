/* script.js - Interaction helpers for the Mallenche site */
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('nav-menu');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const menuSelect = document.getElementById('menu-select');
const sections = menuSelect
  ? Array.from(menuSelect.options).map((option) => {
      const target = document.querySelector(option.value);
      return target;
    }).filter(Boolean)
  : [];

if (menuSelect && sections.length) {
  menuSelect.addEventListener('change', (event) => {
    const value = event.target.value;
    const target = document.querySelector(value);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          menuSelect.value = `#${entry.target.id}`;
        }
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((section) => observer.observe(section));
}
