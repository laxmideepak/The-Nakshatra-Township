// Nakshatra Township Website JavaScript

// DOM elements
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav__link');
const contactForm = document.getElementById('contactForm');
const header = document.getElementById('header');

// Mobile menu toggle
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

// Close mobile menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active link highlighting based on scroll position
function highlightActiveLink() {
    const scrollY = window.pageYOffset;
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - header.offsetHeight - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`a[href="#${sectionId}"]`);
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active-link'));
            if (navLink) {
                navLink.classList.add('active-link');
            }
        }
    });
}

// Header background change on scroll
function changeHeaderBackground() {
    if (window.scrollY >= 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
}

// Scroll event listeners
window.addEventListener('scroll', () => {
    highlightActiveLink();
    changeHeaderBackground();
});

// Contact form handling
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            mobile: document.getElementById('mobile').value.trim(),
            email: document.getElementById('email').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate form
        const validation = validateForm(formData);
        
        if (validation.isValid) {
            // Show success message
            showFormMessage('Thank you for your interest! We will contact you soon to schedule your free site visit.', 'success');
            
            // Reset form
            contactForm.reset();
        } else {
            // Show error message
            showFormMessage(validation.message, 'error');
        }
    });
}

// Form validation
function validateForm(data) {
    const { name, mobile, email } = data;
    
    // Check required fields
    if (!name || !mobile || !email) {
        return {
            isValid: false,
            message: 'Please fill in all required fields (Name, Mobile, Email).'
        };
    }
    
    // Validate name (at least 2 characters)
    if (name.length < 2) {
        return {
            isValid: false,
            message: 'Please enter a valid name (at least 2 characters).'
        };
    }
    
    // Validate mobile number (Indian format)
    const mobileRegex = /^[6-9]\d{9}$/;
    const cleanMobile = mobile.replace(/[\s\-\+\(\)]/g, '');
    
    if (!mobileRegex.test(cleanMobile)) {
        return {
            isValid: false,
            message: 'Please enter a valid 10-digit mobile number.'
        };
    }
    
    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return {
            isValid: false,
            message: 'Please enter a valid email address.'
        };
    }
    
    return { isValid: true };
}

// Show form message
function showFormMessage(message, type) {
    // Remove existing messages
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageEl = document.createElement('div');
    messageEl.className = `form-message form-message--${type}`;
    messageEl.textContent = message;
    
    // Insert message before form
    contactForm.parentNode.insertBefore(messageEl, contactForm);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (messageEl) {
            messageEl.remove();
        }
    }, 5000);
    
    // Scroll to message
    messageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// Add CSS for form messages
function addFormMessageStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .form-message {
            padding: 16px 20px;
            border-radius: 8px;
            margin-bottom: 24px;
            font-weight: 500;
            text-align: center;
            animation: slideIn 0.3s ease-out;
        }
        
        .form-message--success {
            background-color: rgba(33, 128, 141, 0.1);
            color: var(--color-success);
            border: 1px solid rgba(33, 128, 141, 0.2);
        }
        
        .form-message--error {
            background-color: rgba(192, 21, 47, 0.1);
            color: var(--color-error);
            border: 1px solid rgba(192, 21, 47, 0.2);
        }
        
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

// Initialize form message styles
addFormMessageStyles();

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
function setupAnimations() {
    const animatedElements = document.querySelectorAll(
        '.highlight-card, .amenity-card, .choice-card, .location__category'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
}

// Back to top button
function createBackToTopButton() {
    const backToTopBtn = document.createElement('button');
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.className = 'back-to-top';
    backToTopBtn.setAttribute('aria-label', 'Back to top');
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .back-to-top {
            position: fixed;
            bottom: 32px;
            right: 32px;
            width: 50px;
            height: 50px;
            background: var(--color-primary);
            color: var(--color-white);
            border: none;
            border-radius: 50%;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transform: translateY(20px);
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(33, 128, 141, 0.3);
        }
        
        .back-to-top.show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }
        
        .back-to-top:hover {
            background: var(--color-primary-hover);
            transform: translateY(-2px);
            box-shadow: 0 6px 16px rgba(33, 128, 141, 0.4);
        }
        
        @media (max-width: 768px) {
            .back-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
                font-size: 18px;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(backToTopBtn);
    
    // Show/hide based on scroll
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Phone number formatting for Indian numbers
function formatPhoneNumber(input) {
    input.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (value.length > 10) {
            value = value.slice(0, 10);
        }
        
        // Format as XXXXX XXXXX
        if (value.length > 5) {
            value = value.slice(0, 5) + ' ' + value.slice(5);
        }
        
        e.target.value = value;
    });
}

// Initialize phone formatting
const mobileInput = document.getElementById('mobile');
if (mobileInput) {
    formatPhoneNumber(mobileInput);
}

// Page load animations
function initPageAnimations() {
    // Fade in hero content
    const heroContent = document.querySelector('.hero__content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
            heroContent.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
        }, 300);
    }
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setupAnimations();
    createBackToTopButton();
    initPageAnimations();
    
    // Add loading class to body
    document.body.classList.add('loaded');
});

// Handle CTA buttons in hero section
const ctaButtons = document.querySelectorAll('.hero__cta .btn');
ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Add click effect
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 150);
    });
});

// Lazy loading for images (if we had any)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Call lazy loading if needed
lazyLoadImages();

// Enhanced scroll behavior for better UX
let ticking = false;

function updateOnScroll() {
    highlightActiveLink();
    changeHeaderBackground();
    ticking = false;
}

function requestTick() {
    if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
    }
}

// Replace the existing scroll event listener with throttled version
window.removeEventListener('scroll', () => {
    highlightActiveLink();
    changeHeaderBackground();
});

window.addEventListener('scroll', requestTick, { passive: true });

// Error handling for form submission
function handleFormError(error) {
    console.error('Form submission error:', error);
    showFormMessage('Something went wrong. Please try again or contact us directly.', 'error');
}

// Add error boundary for the form
if (contactForm) {
    window.addEventListener('error', (e) => {
        if (e.target === contactForm || contactForm.contains(e.target)) {
            handleFormError(e.error);
        }
    });
}

// Keyboard navigation improvements
document.addEventListener('keydown', (e) => {
    // Close mobile menu with Escape key
    if (e.key === 'Escape' && navMenu.classList.contains('show-menu')) {
        navMenu.classList.remove('show-menu');
    }
    
    // Focus management for mobile menu
    if (e.key === 'Tab' && navMenu.classList.contains('show-menu')) {
        const focusableElements = navMenu.querySelectorAll('a, button');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        if (e.shiftKey) {
            if (document.activeElement === firstElement) {
                lastElement.focus();
                e.preventDefault();
            }
        } else {
            if (document.activeElement === lastElement) {
                firstElement.focus();
                e.preventDefault();
            }
        }
    }
});

console.log('Nakshatra Township website loaded successfully!');