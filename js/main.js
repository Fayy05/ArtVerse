/* ===================================================================
   ArtVerse Gallery — interactions
   - mobile nav auto-close
   - scroll reveal (IntersectionObserver)
   - contact form validation
   =================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ---- Scroll reveal ---- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---- Close mobile navbar after clicking a link ---- */
  const navCollapse = document.getElementById('mainNav');
  if (navCollapse) {
    navCollapse.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
          const toggler = document.querySelector('.navbar-toggler');
          if (toggler) toggler.click();
        }
      });
    });
  }

  /* ---- Contact form validation ---- */
  const form = document.getElementById('contactForm');
  if (form) {
    const fields = {
      name:    form.querySelector('#name'),
      email:   form.querySelector('#email'),
      message: form.querySelector('#message'),
    };
    const note = document.getElementById('formNote');
    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const setState = (input, ok) => {
      const wrap = input.closest('.form-field');
      if (wrap) wrap.classList.toggle('invalid', !ok);
      return ok;
    };

    const validateName    = () => setState(fields.name, fields.name.value.trim().length >= 2);
    const validateEmail   = () => setState(fields.email, emailRe.test(fields.email.value.trim()));
    const validateMessage = () => setState(fields.message, fields.message.value.trim().length >= 10);

    // live feedback once a field has been touched
    fields.name.addEventListener('input', () => {
      if (fields.name.closest('.form-field').classList.contains('invalid')) validateName();
    });
    fields.email.addEventListener('input', () => {
      if (fields.email.closest('.form-field').classList.contains('invalid')) validateEmail();
    });
    fields.message.addEventListener('input', () => {
      if (fields.message.closest('.form-field').classList.contains('invalid')) validateMessage();
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const ok = [validateName(), validateEmail(), validateMessage()].every(Boolean);
      if (ok) {
        form.reset();
        if (note) {
          note.classList.add('show');
          note.textContent = '✓  Thank you — your message has been received. We\'ll be in touch within 2 working days.';
          setTimeout(() => note.classList.remove('show'), 6000);
        }
      } else {
        // focus the first invalid field
        const firstInvalid = form.querySelector('.form-field.invalid input, .form-field.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
      }
    });
  }

  /* ---- Footer year ---- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
