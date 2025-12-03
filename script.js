// scripts.js
document.addEventListener('DOMContentLoaded', () => {
  // AOS init
  if (window.AOS) AOS.init({ duration: 700, once: true });

  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Mobile menu toggle
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  menuToggle && menuToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle && themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light');
    const icon = themeToggle.querySelector('i');
    icon.classList.toggle('fa-sun');
    icon.classList.toggle('fa-moon');
  });

  // Active nav on scroll using IntersectionObserver
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        link && link.classList.add('active');
      }
    });
  }, { root: null, rootMargin: '-40% 0px -40% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));

  // Contact form handling
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = 'Sending...';
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    // Basic client-side validation
    if (!name || !email || !message) {
      status.textContent = 'Please fill all fields.';
      return;
    }

    // Option 1: EmailJS (client-only) - uncomment init scripts in index.html and replace IDs
    // try {
    //   const resp = await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    //     from_name: name,
    //     from_email: email,
    //     message
    //   });
    //   status.textContent = 'Message sent — thank you!';
    //   form.reset();
    // } catch (err) {
    //   console.error(err);
    //   status.textContent = 'Failed to send — try again later.';
    // }

    // Option 2: Send to your backend endpoint (recommended)
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      if (resp.ok) {
        status.textContent = 'Message sent — I will reply soon!';
        form.reset();
      } else {
        const txt = await resp.text();
        status.textContent = 'Failed to send: ' + (txt || resp.statusText);
      }
    } catch (err) {
      console.error(err);
      status.textContent = 'Network error — try again later.';
    }
  });
});
