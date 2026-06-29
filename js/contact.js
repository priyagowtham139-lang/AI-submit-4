document.addEventListener('DOMContentLoaded', () => {

  // ===== Name: live alphabet-only validation =====
  const nameInput = document.getElementById('name');
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      if (/\d/.test(nameInput.value)) {
        alert('Only alphabets are allowed');
        nameInput.value = nameInput.value.replace(/\d/g, '');
        nameInput.style.borderColor = '#e94560';
      } else {
        nameInput.style.borderColor = '';
      }
    });
  }

  // ===== Email: Gmail-only validation on blur =====
  const emailInput = document.getElementById('email');
  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const val = emailInput.value.trim();
      if (val.length > 0 && !val.endsWith('@gmail.com')) {
        alert('Only Gmail IDs are accepted');
        emailInput.style.borderColor = '#e94560';
      } else {
        emailInput.style.borderColor = '';
      }
    });
  }

  // ===== Form Validation =====
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name');
      const email = document.getElementById('email');
      const subject = document.getElementById('subject');
      const message = document.getElementById('message');
      let valid = true;

      [name, email, subject, message].forEach(field => {
        if (field) field.style.borderColor = '';
      });

      if (name && name.value.trim() === '') {
        name.style.borderColor = '#e94560';
        valid = false;
      } else if (name && /\d/.test(name.value)) {
        alert('Only alphabets are allowed');
        name.style.borderColor = '#e94560';
        valid = false;
      }
      if (email && email.value.trim() === '') {
        email.style.borderColor = '#e94560';
        valid = false;
      } else if (email && !email.value.trim().endsWith('@gmail.com')) {
        alert('Only Gmail IDs are allowed');
        email.style.borderColor = '#e94560';
        valid = false;
      }
      if (subject && subject.value.trim() === '') {
        subject.style.borderColor = '#e94560';
        valid = false;
      }
      if (message && message.value.trim() === '') {
        message.style.borderColor = '#e94560';
        valid = false;
      }

      if (valid) {
        const existingMsg = contactForm.querySelector('.success-message');
        if (existingMsg) existingMsg.remove();

        const successMsg = document.createElement('p');
        successMsg.className = 'success-message';
        successMsg.textContent = 'Thank you! Your message has been sent successfully.';
        contactForm.appendChild(successMsg);
        contactForm.reset();
      }
    });
  }

  // ===== FAQ Accordion =====
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        faqItems.forEach(i => i.classList.remove('active'));
        if (!isOpen) {
          item.classList.add('active');
        }
      });
    }
  });

  // ===== Scroll Reveal =====
  const revealElements = document.querySelectorAll('[data-reveal]');
  if (revealElements.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

});
