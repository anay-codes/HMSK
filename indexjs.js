// Global variables
let currentUserType = 'worker';
let currentLanguage = 'en';

// DOM Elements
const loginModal = document.getElementById('loginModal');
const loginForm = document.getElementById('loginForm');

// Login buttons
const loginBtn = document.getElementById('loginBtn');
const heroLoginBtn = document.getElementById('heroLoginBtn');
const finalLoginBtn = document.getElementById('finalLoginBtn');

// Modal controls
const closeLoginModal = document.getElementById('closeLoginModal');

// Language toggle
const langBtns = document.querySelectorAll('.lang-btn');

// Initialize the application
function init() {
    setupEventListeners();
    setupUserTypeSelection();
    setupLanguageToggle();
}

// Setup all event listeners
function setupEventListeners() {
    // Login modal triggers
    loginBtn.addEventListener('click', showLoginModal);
    heroLoginBtn.addEventListener('click', showLoginModal);
    finalLoginBtn.addEventListener('click', showLoginModal);

    // Modal close buttons
    closeLoginModal.addEventListener('click', closeAllModals);

    // Form submissions
    loginForm.addEventListener('submit', handleLogin);

    // OTP buttons
    document.getElementById('phoneOtpBtn').addEventListener('click', () => {
        showMessage('Phone OTP feature will be available soon!', 'success');
    });

    document.getElementById('emailOtpBtn').addEventListener('click', () => {
        showMessage('Email OTP feature will be available soon!', 'success');
    });

    // Close modal when clicking outside
    loginModal.addEventListener('click', (e) => {
        if (e.target === loginModal) closeAllModals();
    });

    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });
}

// Setup user type selection functionality
function setupUserTypeSelection() {
    const loginUserTypes = loginModal.querySelectorAll('.user-type-option');

    // Login modal user type selection
    loginUserTypes.forEach(option => {
        option.addEventListener('click', () => {
            loginUserTypes.forEach(opt => opt.classList.remove('selected'));
            option.classList.add('selected');
            currentUserType = option.dataset.type;
        });
    });
}

// Setup language toggle
function setupLanguageToggle() {
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLanguage = btn.dataset.lang;
            
            // Here you can add language switching logic
            if (currentLanguage === 'ml') {
                showMessage('Malayalam language support coming soon!', 'success');
            }
        });
    });
}

// Modal functions
function showLoginModal() {
    closeAllModals();
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden';
    
    // Focus on first input
    setTimeout(() => {
        document.getElementById('loginId').focus();
    }, 100);
}

function closeAllModals() {
    loginModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Form handling functions
function handleLogin(e) {
    e.preventDefault();
    
    const formData = new FormData(loginForm);
    const loginData = {
        userType: currentUserType,
        loginId: formData.get('loginId'),
        password: formData.get('password'),
        remember: formData.get('remember')
    };

    // Show loading state
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;

    // Simulate login process
    setTimeout(() => {
        // Remove loading state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // For demo purposes - in real app, this would make API call
        if (loginData.loginId && loginData.password) {
            showMessage('Login successful! Redirecting to dashboard...', 'success');
            
            setTimeout(() => {
                // Redirect to login.html page
                window.location.href = 'login.html';
            }, 2000);
        } else {
            showMessage('Please fill in all required fields.', 'error');
        }
    }, 1500);
}

// Utility functions
function showMessage(text, type = 'success') {
    // Remove existing messages
    const existingMessages = document.querySelectorAll('.message');
    existingMessages.forEach(msg => msg.remove());

    // Create new message
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.textContent = text;

    // Add to active modal or create floating message
    const activeModal = document.querySelector('.modal.show .modal-content');
    if (activeModal) {
        activeModal.insertBefore(message, activeModal.firstChild);
    } else {
        // Create floating message
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            padding: 1rem;
            border-radius: 8px;
            font-weight: 600;
            ${type === 'success' 
                ? 'background: rgba(39, 174, 96, 0.1); color: #27AE60; border: 1px solid rgba(39, 174, 96, 0.2);'
                : 'background: rgba(231, 76, 60, 0.1); color: #E74C3C; border: 1px solid rgba(231, 76, 60, 0.2);'
            }
        `;
        document.body.appendChild(message);
    }

    // Auto remove after 5 seconds
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Phone number formatting
function formatPhoneNumber(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    
    if (value.length > 5) {
        value = value.substring(0, 5) + '-' + value.substring(5);
    }
    
    input.value = value;
}

// Add phone formatting to phone inputs
document.addEventListener('DOMContentLoaded', () => {
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', () => formatPhoneNumber(input));
    });
});

// Smooth scrolling for navigation
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Intersection Observer for animations
function setupAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe animation elements
    const animatedElements = document.querySelectorAll('.fade-in, .slide-up');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease';
        observer.observe(el);
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    init();
    setupAnimations();
});

// Handle window resize
window.addEventListener('resize', () => {
    // Close modals on mobile orientation change
    if (window.innerWidth < 768) {
        closeAllModals();
    }
});

// Prevent form submission on enter in modal
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.type !== 'submit') {
        const activeModal = document.querySelector('.modal.show');
        if (activeModal) {
            e.preventDefault();
            const submitBtn = activeModal.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.click();
            }
        }
    }
});