document.addEventListener('DOMContentLoaded', () => {

  const hamburger = document.getElementById('hamburger');
  const closeBtn = document.getElementById('close-btn');
  const navMenu = document.getElementById('nav-menu');
  const overlay = document.getElementById('overlay');

  if (hamburger && closeBtn && navMenu && overlay) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      closeBtn.classList.toggle('active');
      navMenu.classList.toggle('active');
      overlay.classList.toggle('active');
    });

    closeBtn.addEventListener('click', () => {
      hamburger.classList.remove('active');
      closeBtn.classList.remove('active');
      navMenu.classList.remove('active');
      overlay.classList.remove('active');
    });

    overlay.addEventListener('click', () => {
      hamburger.classList.remove('active');
      closeBtn.classList.remove('active');
      navMenu.classList.remove('active');
      overlay.classList.remove('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        closeBtn.classList.remove('active');
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
      });
    });
  }

  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  const footerLogo = document.getElementById('footer-logo');
  if (footerLogo) {
    footerLogo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage) {
      link.classList.add('active');
    }
  });

});
