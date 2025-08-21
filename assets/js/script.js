
// Theme toggle with persistence
const root = document.documentElement;
const saved = localStorage.getItem('theme');
if (saved) root.classList.toggle('light', saved === 'light');
document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'themeToggle') {
    const isLight = root.classList.toggle('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  }
});

// Year in footer
document.addEventListener('DOMContentLoaded', () => {
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
});

// Mobile menu (simple show/hide)
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const show = navLinks.style.display === 'flex' ? 'none' : 'flex';
    navLinks.style.display = show;
    if (show === 'flex') navLinks.style.flexDirection = 'column';
  });
}

// Contact form (mailto UX)
const form = document.getElementById('contactForm');
if (form) {
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    if (!name || !email || !message) {
      if (note) { note.textContent = 'Please fill out all fields.'; note.style.color = 'var(--danger)'; }
      return;
    }
    if (note) { note.style.color = 'var(--muted)'; note.textContent = 'Opening your email app…'; }
    const subject = encodeURIComponent('Coaching Inquiry from ' + name);
    const body = encodeURIComponent(message + '\n\n— ' + name + ' (' + email + ')');
    window.location.href = `mailto:binny2274@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => { if (note) note.textContent = 'If your email app did not open, write to: binny2274@gmail.com'; }, 1800);
  });
}
