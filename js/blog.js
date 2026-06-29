document.addEventListener('DOMContentLoaded', () => {

  /* ----- Category Filtering with Animations ----- */
  const filterButtons = document.querySelectorAll('.category-btn');
  const blogCards = document.querySelectorAll('.blog-card');

  if (filterButtons.length > 0 && blogCards.length > 0) {
    const filterPosts = (category) => {
      blogCards.forEach(post => {
        const postCategory = post.getAttribute('data-category');
        post.classList.remove('filter-visible', 'filter-hidden');
        if (category === 'all' || postCategory === category) {
          post.classList.add('filter-visible');
          post.style.display = '';
        } else {
          post.classList.add('filter-hidden');
          setTimeout(() => { post.style.display = 'none'; }, 400);
        }
      });
    };

    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const category = btn.getAttribute('data-category');
        if (category) filterPosts(category);
      });
    });

    blogCards.forEach(card => card.classList.add('filter-visible'));
  }

  /* ----- Scroll Reveal Animations ----- */
  const revealElements = document.querySelectorAll('[data-reveal]');

  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* ----- Newsletter Gmail Validation ----- */
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const email = input.value.trim().toLowerCase();
      if (!email.endsWith('@gmail.com')) {
        alert('Only Gmail IDs are accepted');
      } else {
        alert('Thank you for subscribing!');
        input.value = '';
      }
    });
  }

  /* ----- Read More Links ----- */
  document.querySelectorAll('.btn-text, .btn-primary').forEach(link => {
    link.addEventListener('click', (e) => {
      if (link.getAttribute('href') && link.getAttribute('href') !== '#' && !link.closest('.newsletter-form')) {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href && href !== '#') {
          window.location.href = href;
        }
      }
    });
  });

});
