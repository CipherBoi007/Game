// assets/js/auth.js - enhanced production version

document.addEventListener('DOMContentLoaded', function() {
    // Login form handler
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const loginBtn = document.getElementById('login-btn');
            const email = document.getElementById('email')?.value;
            const password = document.getElementById('password')?.value;
            const remember = document.querySelector('.checkbox-input')?.checked;
            
            // clear previous errors
            clearErrors();
            
            // validation
            if (!validateEmail(email)) {
                showFieldError('email', 'Please enter a valid email address');
                return;
            }
            
            if (!password || password.length < 8) {
                showFieldError('password', 'Password must be at least 8 characters');
                return;
            }
            
            // show loading state
            loginBtn.classList.add('loading');
            loginBtn.disabled = true;
            
            try {
                // simulate API call
                await simulateAuth('/api/login', { 
                    email, 
                    password, 
                    remember 
                });
                
                // success
                showNotification('Login successful! Redirecting...', 'success');
                
                // redirect to dashboard
                setTimeout(() => {
                    window.location.href = '../app/dashboard.html';
                }, 1000);
                
            } catch (error) {
                showNotification(error.message || 'Authentication failed', 'error');
                loginBtn.classList.remove('loading');
                loginBtn.disabled = false;
            }
        });
    }
    
    // Register form handler
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        // password strength checker
        const passwordInput = document.getElementById('password');
        const strengthBars = document.querySelectorAll('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (passwordInput) {
            passwordInput.addEventListener('input', function() {
                checkPasswordStrength(this.value, strengthBars, strengthText);
            });
        }
        
        // confirm password matching
        const confirmInput = document.getElementById('confirm-password');
        if (confirmInput && passwordInput) {
            confirmInput.addEventListener('input', function() {
                if (this.value && this.value !== passwordInput.value) {
                    this.classList.add('error');
                    showFieldError('confirm-password', 'Passwords do not match');
                } else {
                    this.classList.remove('error');
                    this.classList.add('success');
                }
            });
        }
        
        // form submission
        registerForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const registerBtn = document.getElementById('register-btn');
            const firstName = document.getElementById('first-name')?.value;
            const lastName = document.getElementById('last-name')?.value;
            const email = document.getElementById('email')?.value;
            const company = document.getElementById('company')?.value;
            const password = document.getElementById('password')?.value;
            const confirmPassword = document.getElementById('confirm-password')?.value;
            const termsChecked = document.querySelector('.checkbox-input')?.checked;
            
            // clear previous errors
            clearErrors();
            
            // validation
            let isValid = true;
            
            if (!firstName || !lastName) {
                showFieldError('first-name', 'Full name is required');
                isValid = false;
            }
            
            if (!validateEmail(email)) {
                showFieldError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            if (!password || password.length < 8) {
                showFieldError('password', 'Password must be at least 8 characters');
                isValid = false;
            }
            
            if (password !== confirmPassword) {
                showFieldError('confirm-password', 'Passwords do not match');
                isValid = false;
            }
            
            if (!termsChecked) {
                showNotification('You must agree to the terms of service', 'error');
                isValid = false;
            }
            
            // get selected plan
            const activePlan = document.querySelector('.plan-btn.active')?.dataset.plan || 'hobby';
            
            if (!isValid) return;
            
            // show loading state
            registerBtn.classList.add('loading');
            registerBtn.disabled = true;
            
            try {
                // simulate API call
                await simulateAuth('/api/register', {
                    firstName,
                    lastName,
                    email,
                    company,
                    password,
                    plan: activePlan
                });
                
                // success
                showNotification('Account created! Redirecting...', 'success');
                
                // redirect to dashboard
                setTimeout(() => {
                    window.location.href = '../app/dashboard.html';
                }, 1500);
                
            } catch (error) {
                showNotification(error.message || 'Registration failed', 'error');
                registerBtn.classList.remove('loading');
                registerBtn.disabled = false;
            }
        });
    }
    
    // plan toggle on register page
    const planBtns = document.querySelectorAll('.plan-btn');
    planBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            planBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // update pricing context
            const plan = this.dataset.plan;
            if (plan === 'pro') {
                showNotification('Pro plan selected · 14-day free trial', 'info');
            } else if (plan === 'enterprise') {
                showNotification('Enterprise plan · contact sales to activate', 'info');
            }
        });
    });
    
    // social login handlers
    document.querySelectorAll('.btn-social').forEach(btn => {
        btn.addEventListener('click', function() {
            const provider = this.textContent.trim().toLowerCase();
            showNotification(`Sign in with ${provider} (demo)`, 'info');
        });
    });
    
    // enterprise SSO
    const enterpriseBtn = document.querySelector('.enterprise-login .btn');
    if (enterpriseBtn) {
        enterpriseBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Enterprise SSO redirect (demo)', 'info');
        });
    }
});

// email validation
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// password strength checker
function checkPasswordStrength(password, bars, strengthText) {
    if (!bars) return;
    
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    bars.forEach((bar, index) => {
        if (index < strength) {
            bar.classList.add('active');
        } else {
            bar.classList.remove('active');
        }
    });
    
    if (strengthText) {
        const messages = ['weak', 'fair', 'good', 'strong'];
        strengthText.textContent = messages[strength - 1] || 'minimum 8 characters';
    }
}

// simulate API call
function simulateAuth(endpoint, data) {
    return new Promise((resolve, reject) => {
        console.log(`[auth] ${endpoint}:`, data);
        
        // simulate network delay
        setTimeout(() => {
            // random success/failure for demo
            if (Math.random() > 0.1) { // 90% success rate
                resolve({ success: true, token: 'demo-jwt-token' });
            } else {
                reject(new Error('Server error. Please try again.'));
            }
        }, 1500);
    });
}

// field error handling
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;
    
    field.classList.add('error');
    
    // remove existing error message
    const existing = field.parentNode.querySelector('.error-message');
    if (existing) existing.remove();
    
    // add new error message
    const error = document.createElement('div');
    error.className = 'error-message';
    error.textContent = message;
    field.parentNode.appendChild(error);
}

function clearErrors() {
    document.querySelectorAll('.input-field.error').forEach(field => {
        field.classList.remove('error');
    });
    
    document.querySelectorAll('.error-message').forEach(msg => {
        msg.remove();
    });
}

// notification system
function showNotification(message, type = 'info') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // add icon based on type
    const icon = type === 'success' ? '✓' : type === 'error' ? '✗' : 'ℹ';
    notification.innerHTML = `<span class="notification-icon">${icon}</span>${message}`;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--bg-tertiary);
        border: 1px solid var(--border-strong);
        color: var(--text-primary);
        padding: 12px 24px;
        border-radius: var(--radius-md);
        z-index: 1000;
        animation: slideIn 0.2s ease;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
    `;
    
    if (type === 'success') {
        notification.style.borderLeftColor = 'var(--success)';
        notification.style.borderLeftWidth = '4px';
    } else if (type === 'error') {
        notification.style.borderLeftColor = 'var(--danger)';
        notification.style.borderLeftWidth = '4px';
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.2s ease forwards';
        setTimeout(() => notification.remove(), 200);
    }, 4000);
}

// add animations
if (!document.querySelector('#auth-animation-style')) {
    const style = document.createElement('style');
    style.id = 'auth-animation-style';
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        @keyframes spinner {
            to { transform: rotate(360deg); }
        }
        
        .btn.loading {
            position: relative;
            color: transparent !important;
            pointer-events: none;
        }
        
        .btn.loading::after {
            content: '';
            position: absolute;
            width: 20px;
            height: 20px;
            top: 50%;
            left: 50%;
            margin: -10px 0 0 -10px;
            border: 2px solid var(--text-primary);
            border-top-color: transparent;
            border-radius: 50%;
            animation: spinner 0.6s linear infinite;
        }
    `;
    document.head.appendChild(style);
}