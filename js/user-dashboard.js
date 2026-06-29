document.addEventListener('DOMContentLoaded', () => {
  // ===== Load saved user data =====
  const defaultUser = {
    name: 'Alex Johnson',
    email: 'alex.johnson@gmail.com',
    username: 'alex_johnson',
    bio: 'Passionate about AI and machine learning. Building the future one model at a time.',
    timezone: 'UTC -8'
  };

  let userData = {};
  try {
    const saved = localStorage.getItem('stackly_user');
    userData = saved ? { ...defaultUser, ...JSON.parse(saved) } : { ...defaultUser };
  } catch { userData = { ...defaultUser }; }

  function applyUserData() {
    const userNameEl = document.getElementById('userName');
    if (userNameEl) userNameEl.textContent = userData.name.split(' ')[0];
    const userNameHeaderEl = document.getElementById('userNameHeader');
    if (userNameHeaderEl) userNameHeaderEl.textContent = userData.name.split(' ')[0];
    const profileNameEl = document.getElementById('profileName');
    if (profileNameEl) profileNameEl.textContent = userData.name;
    const profileEmailEl = document.getElementById('profileEmail');
    if (profileEmailEl) profileEmailEl.textContent = userData.email;
    const profileAvatarEl = document.getElementById('profileAvatar');
    if (profileAvatarEl) profileAvatarEl.textContent = userData.name.charAt(0).toUpperCase();
    const profileBio = document.querySelector('.profile-bio');
    if (profileBio) profileBio.textContent = userData.bio;

    const nameInput = document.querySelector('#profileForm input[type="text"]');
    const emailInput = document.querySelector('#profileForm input[type="email"]');
    const bioInput = document.querySelector('#profileForm textarea');
    if (nameInput) nameInput.value = userData.name;
    if (emailInput) emailInput.value = userData.email;
    if (bioInput) bioInput.value = userData.bio;

    document.querySelectorAll('.settings-list .setting-value').forEach(el => {
      const label = el.closest('.setting-item')?.querySelector('span:first-child')?.textContent;
      if (label === 'Username') el.textContent = userData.username;
      if (label === 'Email') el.textContent = userData.email;
      if (label === 'Timezone') el.textContent = userData.timezone;
    });
  }
  applyUserData();

  // ===== Profile form: save & reflect =====
  const profileForm = document.getElementById('profileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = profileForm.querySelectorAll('input, textarea');
      userData.name = inputs[0].value || userData.name;
      userData.email = inputs[1].value || userData.email;
      userData.bio = inputs[2].value || userData.bio;
      localStorage.setItem('stackly_user', JSON.stringify(userData));
      applyUserData();
    });
  }

  // ===== Toggle changes: auto-save =====
  document.querySelectorAll('.toggle input').forEach(toggle => {
    toggle.addEventListener('change', () => {
      localStorage.setItem('stackly_user', JSON.stringify(userData));
    });
  });

  // ===== Hamburger toggle for sidebar =====
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const sidebarClose = document.getElementById('sidebarClose');

  if (hamburgerBtn && sidebar) {
    hamburgerBtn.addEventListener('click', () => {
      hamburgerBtn.classList.toggle('active');
      sidebar.classList.toggle('active');
      if (sidebarOverlay) sidebarOverlay.classList.toggle('active');
    });
  }

  if (sidebarClose && sidebar) {
    sidebarClose.addEventListener('click', () => {
      sidebar.classList.remove('active');
      if (sidebarOverlay) sidebarOverlay.classList.remove('active');
      if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    });
  }

  if (sidebarOverlay && sidebar) {
    sidebarOverlay.addEventListener('click', () => {
      sidebar.classList.remove('active');
      sidebarOverlay.classList.remove('active');
      if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    });
  }

  // ===== Sidebar nav links: close menu on click (mobile) =====
  const currentPage = window.location.pathname.split('/').pop() || 'user-dashboard.html';
  document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) link.classList.add('active');

    link.addEventListener('click', () => {
      sidebar.classList.remove('active');
      if (sidebarOverlay) sidebarOverlay.classList.remove('active');
      if (hamburgerBtn) hamburgerBtn.classList.remove('active');
    });
  });

  // ===== Footer logo scroll to top =====
  const footerLogo = document.getElementById('footer-logo');
  if (footerLogo) {
    footerLogo.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ===== Stats counter animation =====
  const animateValue = (el, start, end, duration, suffix = '') => {
    const range = end - start;
    const startTime = performance.now();
    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(start + range * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const text = el.textContent.replace(/[^0-9.]/g, '');
        const target = parseFloat(text) || 0;
        const suffix = el.textContent.includes('%') ? '%' : el.textContent.includes('k') ? 'k' : '';
        const num = parseFloat(text.replace('k', '')) || 0;
        animateValue(el, 0, num, 1500, suffix);
        statsObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-value').forEach(el => {
    if (el.textContent.trim()) statsObserver.observe(el);
  });
});
