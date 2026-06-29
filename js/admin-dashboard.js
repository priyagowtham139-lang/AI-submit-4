document.addEventListener('DOMContentLoaded', () => {
  // ===== Load saved admin data =====
  const defaultAdmin = {
    name: 'Admin',
    platformName: 'Stackly AI',
    supportEmail: 'support@stackly.ai',
    defaultLanguage: 'English',
    sessionTimeout: '30 min',
    maxUploadSize: '50 MB',
    backupFrequency: 'Daily',
    maintenanceWindow: '02:00 AM'
  };

  let adminData = {};
  try {
    const saved = localStorage.getItem('stackly_admin');
    adminData = saved ? { ...defaultAdmin, ...JSON.parse(saved) } : { ...defaultAdmin };
  } catch { adminData = { ...defaultAdmin }; }

  function applyAdminData() {
    const adminNameEl = document.getElementById('adminName');
    if (adminNameEl) adminNameEl.textContent = adminData.name;
    const adminNameHeaderEl = document.getElementById('adminNameHeader');
    if (adminNameHeaderEl) adminNameHeaderEl.textContent = adminData.name;
    const adminAvatarEl = document.getElementById('adminAvatar');
    if (adminAvatarEl) adminAvatarEl.textContent = adminData.name.charAt(0).toUpperCase();

    document.querySelectorAll('.admin-settings .setting-value').forEach(el => {
      const label = el.closest('.setting-item')?.querySelector('span:first-child')?.textContent;
      if (label === 'Platform Name') el.textContent = adminData.platformName;
      if (label === 'Support Email') el.textContent = adminData.supportEmail;
      if (label === 'Default Language') el.textContent = adminData.defaultLanguage;
    });

    document.querySelectorAll('.config-value').forEach(el => {
      const label = el.closest('.config-item')?.querySelector('span:first-child')?.textContent;
      if (label === 'Session Timeout') el.textContent = adminData.sessionTimeout;
      if (label === 'Max Upload Size') el.textContent = adminData.maxUploadSize;
      if (label === 'Backup Frequency') el.textContent = adminData.backupFrequency;
      if (label === 'Maintenance Window') el.textContent = adminData.maintenanceWindow;
    });
  }
  applyAdminData();

  // ===== Edit buttons → prompt → save → reflect =====
  document.querySelectorAll('.admin-settings .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.setting-item');
      const label = item?.querySelector('span:first-child')?.textContent;
      const current = item?.querySelector('.setting-value')?.textContent;
      const keyMap = {
        'Platform Name': 'platformName',
        'Support Email': 'supportEmail',
        'Default Language': 'defaultLanguage'
      };
      const key = keyMap[label];
      if (!key) return;
      const newVal = prompt(`Enter new ${label.toLowerCase()}:`, current);
      if (newVal && newVal.trim()) {
        adminData[key] = newVal.trim();
        localStorage.setItem('stackly_admin', JSON.stringify(adminData));
        applyAdminData();
      }
    });
  });

  // ===== Invite form =====
  const inviteForm = document.getElementById('inviteForm');
  if (inviteForm) {
    inviteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = inviteForm.querySelector('input');
      if (input && input.value.trim()) {
        alert(`Invitation sent to ${input.value.trim()}`);
        input.value = '';
      }
    });
  }

  // ===== Email template Edit buttons =====
  document.querySelectorAll('.template-item .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
      const templateName = btn.closest('.template-item')?.querySelector('span')?.textContent;
      alert(`Opening editor for "${templateName}" template.`);
    });
  });

  // ===== Security action buttons =====
  document.querySelectorAll('.security-actions .btn-outline').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.textContent.trim();
      alert(`Navigating to ${action} settings...`);
    });
  });

  // ===== Hamburger toggle =====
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

  // ===== Sidebar nav links: close menu & highlight =====
  const currentPage = window.location.pathname.split('/').pop() || 'admin-dashboard.html';
  document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');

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
      el.textContent = start + Math.floor(range * eased) + suffix;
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
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.stat-value').forEach(el => {
    if (el.textContent.trim()) statsObserver.observe(el);
  });
});
