// Toggle between login and signup forms
const loginToggle = document.getElementById('loginToggle');
const signupToggle = document.getElementById('signupToggle');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

loginToggle.addEventListener('click', () => {
    loginToggle.classList.add('active');
    signupToggle.classList.remove('active');
    loginForm.classList.add('active');
    signupForm.classList.remove('active');
});

signupToggle.addEventListener('click', () => {
    signupToggle.classList.add('active');
    loginToggle.classList.remove('active');
    signupForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Password strength indicator
const signupPassword = document.getElementById('signupPassword');
const strengthFill = document.getElementById('strengthFill');
const strengthText = document.getElementById('strengthText');

if (signupPassword) {
    signupPassword.addEventListener('input', (e) => {
        const password = e.target.value;
        const strength = calculatePasswordStrength(password);

        updateStrengthIndicator(strength);
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;

    if (password.length === 0) return 0;

    // Length
    if (password.length >= 8) strength += 25;
    if (password.length >= 12) strength += 15;

    // Contains lowercase
    if (/[a-z]/.test(password)) strength += 15;

    // Contains uppercase
    if (/[A-Z]/.test(password)) strength += 15;

    // Contains numbers
    if (/\d/.test(password)) strength += 15;

    // Contains special characters
    if (/[^a-zA-Z\d]/.test(password)) strength += 15;

    return Math.min(strength, 100);
}

function updateStrengthIndicator(strength) {
    strengthFill.style.width = strength + '%';

    if (strength === 0) {
        strengthFill.style.background = 'transparent';
        strengthText.textContent = '';
    } else if (strength < 40) {
        strengthFill.style.background = '#ef4444';
        strengthText.textContent = 'Debole';
        strengthText.style.color = '#ef4444';
    } else if (strength < 70) {
        strengthFill.style.background = '#f59e0b';
        strengthText.textContent = 'Media';
        strengthText.style.color = '#f59e0b';
    } else {
        strengthFill.style.background = '#10b981';
        strengthText.textContent = 'Forte';
        strengthText.style.color = '#10b981';
    }
}

// Form validation
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    if (validateEmail(email) && password.length >= 6) {
        // Simulate login
        showNotification('Accesso in corso...', 'success');
        console.log('Login attempt:', { email, rememberMe });

        // In a real app, this would make an API call
        setTimeout(() => {
            showNotification('Login effettuato con successo!', 'success');
        }, 1500);
    } else {
        showNotification('Controlla i dati inseriti', 'error');
    }
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('signupName').value;
    const company = document.getElementById('signupCompany').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;

    // Validation
    if (!name || name.length < 2) {
        showNotification('Inserisci un nome valido', 'error');
        return;
    }

    if (!company || company.length < 2) {
        showNotification('Inserisci il nome dell\'azienda', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('Inserisci un\'email valida', 'error');
        return;
    }

    if (password.length < 8) {
        showNotification('La password deve essere di almeno 8 caratteri', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showNotification('Le password non corrispondono', 'error');
        return;
    }

    if (!acceptTerms) {
        showNotification('Devi accettare i termini di servizio', 'error');
        return;
    }

    // Simulate signup
    showNotification('Creazione account in corso...', 'success');
    console.log('Signup attempt:', { name, company, email });

    // In a real app, this would make an API call
    setTimeout(() => {
        showNotification('Account creato con successo!', 'success');
        // Switch to login form
        setTimeout(() => {
            loginToggle.click();
        }, 1500);
    }, 1500);
});

// Email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles for notification
    const style = document.createElement('style');
    if (!document.querySelector('#notification-styles')) {
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 16px 24px;
                border-radius: 10px;
                font-weight: 600;
                z-index: 1000;
                animation: slideInDown 0.3s ease, slideOutUp 0.3s ease 2.7s;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
            }

            .notification-success {
                background: linear-gradient(135deg, #10b981, #059669);
                color: white;
            }

            .notification-error {
                background: linear-gradient(135deg, #ef4444, #dc2626);
                color: white;
            }

            .notification-info {
                background: linear-gradient(135deg, #667eea, #764ba2);
                color: white;
            }

            @keyframes slideInDown {
                from {
                    opacity: 0;
                    transform: translateY(-100px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }

            @keyframes slideOutUp {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(-100px);
                }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Social login handlers (placeholder)
document.querySelectorAll('.social-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const provider = btn.classList.contains('google') ? 'Google' : 'Microsoft';
        showNotification(`Login con ${provider} in arrivo...`, 'info');
        console.log(`Social login with ${provider}`);
    });
});

// Add input animation effects
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });

    input.addEventListener('blur', function() {
        this.parentElement.classList.remove('focused');
    });
});

// Prevent form submission on Enter in password fields (except when focused on submit button)
document.querySelectorAll('input').forEach(input => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.type !== 'submit') {
            // Let the form handle it naturally
            const form = input.closest('form');
            if (form) {
                // If it's the last input, submit the form
                const inputs = Array.from(form.querySelectorAll('input:not([type="checkbox"])'));
                const currentIndex = inputs.indexOf(input);
                if (currentIndex === inputs.length - 1) {
                    form.requestSubmit();
                } else {
                    // Otherwise, focus next input
                    inputs[currentIndex + 1]?.focus();
                    e.preventDefault();
                }
            }
        }
    });
});

// Add visual feedback on form submission
const submitButtons = document.querySelectorAll('.submit-btn');
submitButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        this.style.transform = 'scale(0.98)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Show welcome message on page load
window.addEventListener('load', () => {
    setTimeout(() => {
        showNotification('Benvenuto! Accedi o registrati per iniziare', 'info');
    }, 500);
});
