document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const emailInput = document.getElementById('loginEmail');
  const passwordInput = document.getElementById('loginPassword');
  const togglePassword = document.getElementById('toggleLoginPassword');

  // Eye toggle for password
  if (togglePassword && passwordInput) {
    togglePassword.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePassword.textContent = isPassword ? '🙈' : '👁';
    });
  }

  // Validate Gmail only
  const validateEmail = (email) => email.trim().toLowerCase().endsWith('@gmail.com');

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      if (emailInput.value.trim() && !validateEmail(emailInput.value)) {
        alert('Only Gmail addresses are accepted');
        emailInput.style.borderColor = '#e94560';
      } else {
        emailInput.style.borderColor = '';
      }
    });
    emailInput.addEventListener('input', () => {
      if (emailInput.value.trim() && !validateEmail(emailInput.value)) {
        emailInput.style.borderColor = '#e94560';
      } else {
        emailInput.style.borderColor = '';
      }
    });
  }

  // Password strength alert
  if (passwordInput) {
    passwordInput.addEventListener('blur', () => {
      const pw = passwordInput.value.trim();
      if (pw && pw.length < 6) {
        alert('Password must be at least 6 characters for a strong password');
        passwordInput.style.borderColor = '#e94560';
      } else if (pw) {
        passwordInput.style.borderColor = '#00D4AA';
      }
    });
  }

  // Form submit
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const email = emailInput.value.trim();
      const password = passwordInput.value.trim();
      
      if (!email) { alert('Please enter your email'); emailInput.focus(); return; }
      if (!validateEmail(email)) { alert('Only Gmail addresses are accepted'); emailInput.focus(); return; }
      if (!password) { alert('Please enter your password'); passwordInput.focus(); return; }
      
      const selectedRole = document.querySelector('input[name="role"]:checked');
      if (!selectedRole) { alert('Please select a role'); return; }
      
      const role = selectedRole.value;
      const emailName = email.split('@')[0];
      const displayName = emailName.replace(/[._-]/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

      if (role === 'admin') {
        const adminData = {
          name: displayName,
          platformName: 'Stackly AI',
          supportEmail: email,
          defaultLanguage: 'English',
          sessionTimeout: '30 min',
          maxUploadSize: '50 MB',
          backupFrequency: 'Daily',
          maintenanceWindow: '02:00 AM'
        };
        localStorage.setItem('stackly_admin', JSON.stringify(adminData));
        window.location.href = 'admin-dashboard.html';
      } else {
        const userData = {
          name: displayName,
          email: email,
          username: emailName,
          bio: 'Passionate about AI and machine learning. Building the future one model at a time.',
          timezone: 'UTC -8'
        };
        localStorage.setItem('stackly_user', JSON.stringify(userData));
        window.location.href = 'user-dashboard.html';
      }
    });
  }
});
