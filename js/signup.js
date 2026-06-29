document.addEventListener('DOMContentLoaded', () => {
  const signupForm = document.getElementById('signupForm');
  const nameInput = document.getElementById('signupName');
  const emailInput = document.getElementById('signupEmail');
  const passwordInput = document.getElementById('signupPassword');
  const confirmInput = document.getElementById('signupConfirmPassword');
  const togglePassword = document.getElementById('toggleSignupPassword');
  const toggleConfirm = document.getElementById('toggleConfirmPassword');
  const strengthFill = document.getElementById('strengthFill');
  const strengthText = document.getElementById('strengthText');
  const agreeCheckbox = document.getElementById('agreeTerms');

  // Name: alphabets only
  if (nameInput) {
    nameInput.addEventListener('input', () => {
      const filtered = nameInput.value.replace(/[^a-zA-Z\s]/g, '');
      if (filtered !== nameInput.value) {
        alert('Only alphabets are accepted');
        nameInput.value = filtered;
      }
    });
  }

  // Email: Gmail only
  const validateEmail = (email) => email.trim().toLowerCase().endsWith('@gmail.com');

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      const val = emailInput.value.trim();
      if (val && !validateEmail(val)) {
        alert('Only Gmail IDs are accepted');
        emailInput.style.borderColor = '#e94560';
      } else {
        emailInput.style.borderColor = '';
      }
    });
    emailInput.addEventListener('input', () => {
      const val = emailInput.value.trim();
      if (val && !validateEmail(val)) {
        emailInput.style.borderColor = '#e94560';
      } else {
        emailInput.style.borderColor = '';
      }
    });
  }

  // Password strength
  const updateStrength = () => {
    if (!passwordInput || !strengthFill) return;
    const val = passwordInput.value;
    let width = '0%';
    let color = 'transparent';
    let text = '';

    if (val.length === 0) {
      width = '0%';
      color = 'transparent';
      text = '';
    } else if (val.length < 6) {
      width = '25%';
      color = '#e94560';
      text = 'Weak';
    } else if (val.length < 10) {
      width = '60%';
      color = '#fd7e14';
      text = 'Medium';
    } else {
      width = '100%';
      color = '#00D4AA';
      text = 'Strong';
    }

    strengthFill.style.width = width;
    strengthFill.style.backgroundColor = color;
    if (strengthText) {
      strengthText.textContent = text;
      strengthText.style.color = color;
    }
  };

  if (passwordInput) {
    passwordInput.addEventListener('input', updateStrength);
  }

  // Eye toggle for password
  const toggleField = (input, toggle) => {
    if (!input || !toggle) return;
    toggle.addEventListener('click', () => {
      const isPassword = input.type === 'password';
      input.type = isPassword ? 'text' : 'password';
      toggle.textContent = isPassword ? '🙈' : '👁';
    });
  };

  toggleField(passwordInput, togglePassword);
  toggleField(confirmInput, toggleConfirm);

  // Confirm password match
  if (confirmInput && passwordInput) {
    confirmInput.addEventListener('blur', () => {
      if (confirmInput.value && confirmInput.value !== passwordInput.value) {
        alert('Passwords do not match');
        confirmInput.style.borderColor = '#e94560';
      } else {
        confirmInput.style.borderColor = '';
      }
    });
    confirmInput.addEventListener('input', () => {
      if (confirmInput.value && confirmInput.value !== passwordInput.value) {
        confirmInput.style.borderColor = '#e94560';
      } else {
        confirmInput.style.borderColor = '';
      }
    });
  }

  // Form submit
  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!nameInput.value.trim()) { alert('Please enter your name'); nameInput.focus(); return; }
      
      const email = emailInput.value.trim();
      if (!email) { alert('Please enter your email'); emailInput.focus(); return; }
      if (!validateEmail(email)) { alert('Only Gmail IDs are accepted'); emailInput.focus(); return; }

      const password = passwordInput.value;
      if (!password) { alert('Please enter a password'); passwordInput.focus(); return; }
      if (password.length < 6) { alert('Password must be at least 6 characters'); passwordInput.focus(); return; }

      if (!confirmInput.value) { alert('Please confirm your password'); confirmInput.focus(); return; }
      if (password !== confirmInput.value) { alert('Passwords do not match'); confirmInput.focus(); return; }

      const roleSelected = document.querySelector('input[name="role"]:checked');
      if (!roleSelected) { alert('Please select a role'); return; }

      if (!agreeCheckbox.checked) { alert('Please agree to Privacy Policy and Terms & Conditions'); return; }

      const name = nameInput.value.trim();
      const emailUsername = email.split('@')[0];

      if (roleSelected.value === 'admin') {
        const adminData = {
          name: name,
          platformName: 'Stackly AI',
          supportEmail: email,
          defaultLanguage: 'English',
          sessionTimeout: '30 min',
          maxUploadSize: '50 MB',
          backupFrequency: 'Daily',
          maintenanceWindow: '02:00 AM'
        };
        localStorage.setItem('stackly_admin', JSON.stringify(adminData));
        window.location.href = 'error-404.html';
      } else {
        const userData = {
          name: name,
          email: email,
          username: emailUsername,
          bio: 'Passionate about AI and machine learning. Building the future one model at a time.',
          timezone: 'UTC -8'
        };
        localStorage.setItem('stackly_user', JSON.stringify(userData));
        window.location.href = 'error-404.html';
      }
    });
  }
});
