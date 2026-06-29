document.addEventListener('DOMContentLoaded', () => {

  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length > 0) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      if (isNaN(target)) return;
      const duration = 2000;
      const start = performance.now();

      const update = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const current = Math.floor(progress * target);
        el.textContent = current;
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target;
        }
      };
      requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(el => observer.observe(el));
  }

  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.testimonial-prev');
  const nextBtn = document.querySelector('.testimonial-next');
  if (cards.length > 0 && prevBtn && nextBtn) {
    let currentIndex = 0;
    let autoSlideInterval;

    const showCard = (index) => {
      cards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
      });
      currentIndex = index;
    };

    const startAutoSlide = () => {
      stopAutoSlide();
      autoSlideInterval = setInterval(() => {
        const next = (currentIndex + 1) % cards.length;
        showCard(next);
      }, 5000);
    };

    const stopAutoSlide = () => {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
      }
    };

    prevBtn.addEventListener('click', () => {
      const prev = (currentIndex - 1 + cards.length) % cards.length;
      showCard(prev);
      startAutoSlide();
    });

    nextBtn.addEventListener('click', () => {
      const next = (currentIndex + 1) % cards.length;
      showCard(next);
      startAutoSlide();
    });

    showCard(0);
    startAutoSlide();
  }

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

  const pricingToggle = document.getElementById('pricing-toggle');
  const monthlyPrices = document.querySelectorAll('.price-monthly');
  const yearlyPrices = document.querySelectorAll('.price-yearly');
  if (pricingToggle) {
    const updatePrices = () => {
      const isYearly = pricingToggle.checked;
      monthlyPrices.forEach(el => el.style.display = isYearly ? 'none' : '');
      yearlyPrices.forEach(el => el.style.display = isYearly ? '' : 'none');
    };
    pricingToggle.addEventListener('change', updatePrices);
    updatePrices();
  }

  const pricingCards = document.querySelectorAll('.pricing-card');
  pricingCards.forEach(card => {
    card.addEventListener('click', () => {
      pricingCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
    });
  });

  const subscribeBtn = document.getElementById('subscribeBtn');
  if (subscribeBtn) {
    subscribeBtn.addEventListener('click', () => {
      const email = document.getElementById('newsletterEmail').value.trim();
      if (!email) {
        alert('Please enter your email address');
        return;
      }
      if (!email.endsWith('@gmail.com')) {
        alert('Only Gmail IDs accepted');
        return;
      }
      document.getElementById('successOverlay').classList.add('active');
      document.getElementById('newsletterForm').reset();
    });
  }

  const closeSuccess = document.getElementById('closeSuccess');
  const successOverlay = document.getElementById('successOverlay');
  if (closeSuccess && successOverlay) {
    closeSuccess.addEventListener('click', () => {
      successOverlay.classList.remove('active');
    });
    successOverlay.addEventListener('click', (e) => {
      if (e.target === successOverlay) {
        successOverlay.classList.remove('active');
      }
    });
  }

  const heroSection = document.querySelector('.hero');
  if (heroSection && !document.querySelector('.particles-canvas')) {
    const canvas = document.createElement('canvas');
    canvas.className = 'particles-canvas';
    canvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:0;';
    heroSection.style.position = 'relative';
    heroSection.insertBefore(canvas, heroSection.firstChild);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animFrameId;

    const resize = () => {
      canvas.width = heroSection.offsetWidth;
      canvas.height = heroSection.offsetHeight;
    };

    const createParticles = (count) => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 4 + 1,
          speedX: (Math.random() - 0.5) * 0.5,
          speedY: (Math.random() - 0.5) * 0.5,
          opacity: Math.random() * 0.5 + 0.2
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`;
        ctx.fill();
      });
      animFrameId = requestAnimationFrame(animate);
    };

    resize();
    createParticles(50);
    animate();

    window.addEventListener('resize', () => {
      resize();
      createParticles(50);
    });

    const observer = new MutationObserver(() => {
      if (!document.body.contains(canvas)) {
        cancelAnimationFrame(animFrameId);
        observer.disconnect();
      }
    });
    observer.observe(heroSection, { childList: true });
  }

  const fadeElements = document.querySelectorAll('.fade-in');
  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          fadeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => fadeObserver.observe(el));
  }

});
