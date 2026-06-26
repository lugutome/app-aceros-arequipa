/* ============================================
   Aceros Arequipa - Login JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // ---- DOM Elements ----
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const btnLogin = document.getElementById('btnLogin');
    const togglePassword = document.getElementById('togglePassword');
    const usernameError = document.getElementById('usernameError');
    const passwordError = document.getElementById('passwordError');

    // ---- Toggle Password Visibility ----
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';

            // Swap icon
            const eyeOpen = togglePassword.querySelector('.eye-open');
            const eyeClosed = togglePassword.querySelector('.eye-closed');

            if (eyeOpen && eyeClosed) {
                eyeOpen.style.display = isPassword ? 'none' : 'block';
                eyeClosed.style.display = isPassword ? 'block' : 'none';
            }
        });
    }

    // ---- Real-time Validation ----
    if (usernameInput) {
        usernameInput.addEventListener('input', () => {
            clearError(usernameError);
        });
    }

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            clearError(passwordError);
        });
    }

    // ---- Form Submit ----
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Reset errors
            clearError(usernameError);
            clearError(passwordError);

            let isValid = true;

            // Validate username
            const username = usernameInput.value.trim();
            if (!username) {
                showError(usernameError, 'Ingresa tu usuario');
                isValid = false;
            }

            // Validate password
            const password = passwordInput.value.trim();
            if (!password) {
                showError(passwordError, 'Ingresa tu contraseña');
                isValid = false;
            }

            if (!isValid) return;

            // Show loading state
            setLoading(true);

            // Simulate login request
            setTimeout(() => {
                setLoading(false);
                console.log('Login attempt:', { username, password });
                // Here you would redirect or handle the response
                window.location.href = 'dashboard.html';
            }, 2000);
        });
    }

    // ---- Ripple Effect on Button ----
    if (btnLogin) {
        btnLogin.addEventListener('click', (e) => {
            const rect = btnLogin.getBoundingClientRect();
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = `${size}px`;
            ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
            ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
            btnLogin.appendChild(ripple);

            ripple.addEventListener('animationend', () => {
                ripple.remove();
            });
        });
    }

    // ---- Helper Functions ----
    function showError(element, message) {
        if (element) {
            element.textContent = message;
            element.classList.add('visible');
        }
    }

    function clearError(element) {
        if (element) {
            element.textContent = '';
            element.classList.remove('visible');
        }
    }

    function setLoading(loading) {
        if (btnLogin) {
            if (loading) {
                btnLogin.classList.add('loading');
                btnLogin.disabled = true;
            } else {
                btnLogin.classList.remove('loading');
                btnLogin.disabled = false;
            }
        }
    }
});
