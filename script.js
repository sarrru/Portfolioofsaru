// Scroll reveal
const revealEls = document.querySelectorAll(
  '.section-title, .about-grid, .info-card, .skill-card, .project-card, .contact-grid, .section-label'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#7c6dfa';
    }
  });
});

// Navbar shrink on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  navbar.style.padding = window.scrollY > 50 ? '0.75rem 2.5rem' : '1.1rem 2.5rem';
});

// Contact form
const form = document.querySelector('.contact-form');
const toast = document.getElementById('toast');

function showToast(msg, success = true) {
  toast.textContent = msg;
  toast.style.background = success ? '#2ecc71' : '#e74c3c';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const btn = form.querySelector('button');
  btn.textContent = 'Sending...';
  btn.disabled = true;

  const response = await fetch(form.action, {
    method: 'POST',
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  });

  if (response.ok) {
    showToast('✓ Message sent successfully!');
    form.reset();
  } else {
    showToast('✗ Something went wrong. Try again.', false);
  }

  btn.textContent = 'Send Message →';
  btn.disabled = false;
});
