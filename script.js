/* ── script.js ── */

// Smooth quote-form submission feedback
document.addEventListener('DOMContentLoaded', () => {

  // --- Quote Form ---
  const form = document.querySelector('.contact-form');
  const submitBtn = form ? form.querySelector('.form-submit') : null;

  if (form && submitBtn) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name    = form.querySelector('input[type="text"]');
      const contact = form.querySelectorAll('input[type="text"]')[1];
      const service = form.querySelector('select');
      const message = form.querySelector('textarea');

      // Simple validation
      if (!name.value.trim() || !contact.value.trim() || !service.value) {
        submitBtn.textContent = 'Please fill in all required fields';
        submitBtn.style.background = '#b82e07';
        setTimeout(() => {
          submitBtn.textContent = 'Send Request →';
          submitBtn.style.background = '';
        }, 2500);
        return;
      }

      // Success state
      submitBtn.textContent = 'Request Sent ✓';
      submitBtn.disabled = true;
      submitBtn.style.background = '#2d6a4f';

      // Reset after delay
      setTimeout(() => {
        form.reset();
        submitBtn.textContent = 'Send Request →';
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 3000);
    });
  }

  // --- Active nav link highlight on scroll ---
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'nav-active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { threshold: 0.35 });

  sections.forEach(sec => observer.observe(sec));

});
