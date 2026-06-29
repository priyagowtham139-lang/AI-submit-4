document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------------------------------
  // 1. Counter animation for achievement numbers
  // ---------------------------------------------------------------------------
  const achieveNumbers = document.querySelectorAll('.achieve-number');
  if (achieveNumbers.length > 0) {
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

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    achieveNumbers.forEach(el => counterObserver.observe(el));
  }

  // ---------------------------------------------------------------------------
  // 2. Achievement bar animation on scroll
  // ---------------------------------------------------------------------------
  const achieveBars = document.querySelectorAll('.achieve-fill');
  if (achieveBars.length > 0) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const width = el.style.width;
          el.style.width = '0%';
          setTimeout(() => {
            el.style.width = width;
          }, 300);
          barObserver.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    achieveBars.forEach(el => barObserver.observe(el));
  }

  // ---------------------------------------------------------------------------
  // 3. Timeline item scroll animation (class-based, CSS handles transitions)
  // ---------------------------------------------------------------------------
  const timelineItems = document.querySelectorAll('.timeline-item');
  if (timelineItems.length > 0) {
    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          timelineObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    timelineItems.forEach((item, i) => {
      item.style.setProperty('--item-index', i);
      timelineObserver.observe(item);
    });
  }

  // ---------------------------------------------------------------------------
  // 4. Timeline progress line (tracks scroll through the story section)
  // ---------------------------------------------------------------------------
  const storySection = document.querySelector('.story-section');
  const progressLine = document.querySelector('.timeline-line-progress');
  if (storySection && progressLine) {
    const updateProgress = () => {
      const rect = storySection.getBoundingClientRect();
      const totalHeight = rect.height;
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalHeight, 0), 1);
      progressLine.style.height = `${progress * 100}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
  }

  // ---------------------------------------------------------------------------
  // 5. Ambient canvas particles
  // ---------------------------------------------------------------------------
  const canvas = document.querySelector('.story-particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId = null;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const createParticles = () => {
      const count = Math.min(Math.floor(canvas.width / 20), 60);
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 0.5,
          speedX: (Math.random() - 0.5) * 0.3,
          speedY: (Math.random() - 0.5) * 0.3,
          opacity: Math.random() * 0.4 + 0.1,
          hue: Math.random() < 0.5 ? 248 : 172,
        });
      }
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 100%, 70%, ${p.opacity})`;
        ctx.fill();

        // subtle connecting lines between nearby particles
        particles.forEach((q) => {
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `hsla(${(p.hue + q.hue) / 2}, 100%, 70%, ${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });

      animId = requestAnimationFrame(drawParticles);
    };

    const initParticles = () => {
      if (animId) cancelAnimationFrame(animId);
      resize();
      createParticles();
      drawParticles();
    };

    initParticles();
    window.addEventListener('resize', initParticles);

    // Pause particles when off-screen for performance
    const pauseObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (!animId) drawParticles();
        } else {
          if (animId) {
            cancelAnimationFrame(animId);
            animId = null;
          }
        }
      });
    }, { threshold: 0 });
    pauseObserver.observe(canvas);
  }

});
