document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      navMenu.classList.toggle('nav-open');
      navToggle.classList.toggle('active');
    });
  }

  // Smooth scroll for anchor links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        if (navMenu && navMenu.classList.contains('nav-open')) {
          navMenu.classList.remove('nav-open');
          if (navToggle) navToggle.classList.remove('active');
        }
      }
    });
  });

  // Contact form validation and fake submit
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const message = document.getElementById('message');
      const formMessage = document.getElementById('success-message');
      let valid = true;

      // Reset previous errors
      document.querySelectorAll('.error').forEach(function (el) { el.remove(); });

      if (!name.value.trim()) {
        showError(name, 'Name is required');
        valid = false;
      }
      if (!email.value.trim()) {
        showError(email, 'Email is required');
        valid = false;
      } else if (!isValidEmail(email.value)) {
        showError(email, 'Please enter a valid email');
        valid = false;
      }
      if (!message.value.trim()) {
        showError(message, 'Message is required');
        valid = false;
      }

      if (valid) {
        // Fake submit
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        setTimeout(function () {
          if (formMessage) {
            formMessage.textContent = 'Thank you, ' + name.value.trim() + '! Your message has been sent.';
            formMessage.classList.add('success');
          }
          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
          }
        }, 1000);
      }
    });
  }

  function showError(input, message) {
    const error = document.createElement('span');
    error.className = 'error';
    error.textContent = message;
    input.parentNode.appendChild(error);
    input.classList.add('input-error');
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Intersection observer for fade-in animations
  const fadeElements = document.querySelectorAll('.fade-in');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: show all
    fadeElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }
});