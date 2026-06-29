document.addEventListener('DOMContentLoaded', () => {

  // Service detail cards scroll animation
  const serviceCards = document.querySelectorAll('.service-detail-card');
  if (serviceCards.length > 0) {
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    serviceCards.forEach(card => cardObserver.observe(card));
  }

  // Process accordion
  const accItems = document.querySelectorAll('.process-acc-item');
  if (accItems.length > 0) {
    accItems.forEach(item => {
      const header = item.querySelector('.process-acc-header');
      if (header) {
        header.addEventListener('click', () => {
          const isOpen = item.classList.contains('active');
          accItems.forEach(i => i.classList.remove('active'));
          if (!isOpen) {
            item.classList.add('active');
            header.setAttribute('aria-expanded', 'true');
          } else {
            header.setAttribute('aria-expanded', 'false');
          }
        });
      }
    });
  }

  // Technology cards scroll animation
  const techCards = document.querySelectorAll('.tech-card');
  if (techCards.length > 0) {
    const techObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          techObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    techCards.forEach(card => techObserver.observe(card));
  }

  // CTA section scroll animation
  const ctaContent = document.querySelector('.cta-section .cta-content');
  if (ctaContent) {
    const ctaObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          ctaObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    ctaObserver.observe(ctaContent);
  }

});
