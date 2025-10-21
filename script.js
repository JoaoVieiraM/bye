// ByeCupim Website JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScrolling();
    initContactForm();
    initAnimations();
    initWhatsAppIntegration();
    initTestimonialsCarousel();
    initHeaderScroll();

    console.log('ByeCupim website loaded successfully!');
});

// Header Scroll - Hide header when scrolling down
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    const scrollThreshold = 50; // Pixels to scroll before hiding header

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > scrollThreshold) {
            // User has scrolled down more than threshold
            header.classList.add('scrolled');
        } else {
            // User is at the top of the page
            header.classList.remove('scrolled');
        }

        lastScrollTop = scrollTop;
    });
}

// Mobile Menu Toggle
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

// Smooth Scrolling for Navigation Links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// WhatsApp Integration
function openWhatsApp(customMessage = '') {
    // Primary WhatsApp number from ByeCupim
    const phoneNumber = '5511919749856'; // (11) 91974-9856
    
    // Default message based on context
    let message = customMessage || getContextualMessage();
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Track WhatsApp click (optional analytics)
    trackEvent('WhatsApp', 'Click', 'Contact Button');
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
}

// Get contextual message based on user's current section
function getContextualMessage() {
    const currentSection = getCurrentSection();
    const messages = {
        'home': 'Olá! Visitei o site da ByeCupim e gostaria de saber mais sobre o controle de cupins.',
        'services': 'Olá! Tenho interesse nos serviços da ByeCupim. Gostaria de mais informações.',
        'about': 'Olá! Vi que vocês têm mais de 25 anos de experiência. Gostaria de um orçamento.',
        'contact': 'Olá! Gostaria de solicitar um orçamento para controle de cupins.',
        'default': 'Olá! Visitei o site da ByeCupim e gostaria de mais informações sobre controle de cupins.'
    };
    
    return messages[currentSection] || messages['default'];
}

// Get current section based on scroll position
function getCurrentSection() {
    const sections = ['home', 'services', 'about', 'contact'];
    const scrollPosition = window.scrollY + 100;
    
    for (let section of sections) {
        const element = document.getElementById(section);
        if (element) {
            const sectionTop = element.offsetTop;
            const sectionBottom = sectionTop + element.offsetHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                return section;
            }
        }
    }
    
    return 'default';
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const phone = formData.get('phone');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Validate form
            if (!validateForm(name, phone)) {
                return;
            }
            
            // Create WhatsApp message with form data
            const whatsappMessage = createWhatsAppMessage(name, phone, email, message);
            
            // Open WhatsApp with the message
            openWhatsApp(whatsappMessage);
            
            // Show success message
            showFormSuccess();
            
            // Reset form
            contactForm.reset();
            
            // Track form submission
            trackEvent('Form', 'Submit', 'Contact Form');
        });
    }
}

// Form Validation
function validateForm(name, phone) {
    let isValid = true;
    
    // Clear previous error states
    clearFormErrors();
    
    // Validate name
    if (!name || name.trim().length < 2) {
        showFieldError('name', 'Nome deve ter pelo menos 2 caracteres');
        isValid = false;
    }
    
    // Validate phone
    const phoneRegex = /^[\d\s\-\(\)\+]{10,}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\s/g, ''))) {
        showFieldError('phone', 'Telefone deve ter pelo menos 10 dígitos');
        isValid = false;
    }
    
    return isValid;
}

// Show field error
function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    if (field) {
        field.style.borderColor = '#dc3545';
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.error-message');
        if (existingError) {
            existingError.remove();
        }
        
        // Add error message
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = '#dc3545';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }
}

// Clear form errors
function clearFormErrors() {
    const fields = ['name', 'phone', 'email', 'message'];
    fields.forEach(fieldName => {
        const field = document.getElementById(fieldName);
        if (field) {
            field.style.borderColor = '#E9ECEF';
            
            const errorMessage = field.parentNode.querySelector('.error-message');
            if (errorMessage) {
                errorMessage.remove();
            }
        }
    });
}

// Create WhatsApp message from form data
function createWhatsAppMessage(name, phone, email, message) {
    let whatsappMessage = `🏠 *Solicitação de Orçamento - ByeCupim*\n\n`;
    whatsappMessage += `👤 *Nome:* ${name}\n`;
    whatsappMessage += `📱 *Telefone:* ${phone}\n`;
    
    if (email) {
        whatsappMessage += `📧 *E-mail:* ${email}\n`;
    }
    
    if (message) {
        whatsappMessage += `💬 *Mensagem:*\n${message}\n`;
    }
    
    whatsappMessage += `\n✅ Solicitação enviada através do site da ByeCupim`;
    
    return whatsappMessage;
}

// Show form success message
function showFormSuccess() {
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: #28a745;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 1001;
        animation: slideIn 0.3s ease-out;
    `;
    successDiv.innerHTML = `
        <div style="display: flex; align-items: center; gap: 0.5rem;">
            <i class="fas fa-check-circle"></i>
            <span>Redirecionando para o WhatsApp...</span>
        </div>
    `;
    
    // Add animation keyframes
    if (!document.querySelector('#success-animation-styles')) {
        const style = document.createElement('style');
        style.id = 'success-animation-styles';
        style.textContent = `
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(successDiv);
    
    // Remove success message after 3 seconds
    setTimeout(() => {
        successDiv.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if (successDiv.parentNode) {
                successDiv.parentNode.removeChild(successDiv);
            }
        }, 300);
    }, 3000);
}

// Initialize animations and scroll effects
function initAnimations() {
    // Add intersection observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .client-card, .testimonial-card');
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
    
    // Add parallax effect to hero section
    initParallaxEffect();
}

// Parallax effect for hero section
function initParallaxEffect() {
    const hero = document.querySelector('.hero');
    
    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            
            if (scrolled < hero.offsetHeight) {
                hero.style.transform = `translateY(${rate}px)`;
            }
        });
    }
}

// WhatsApp Integration Setup
function initWhatsAppIntegration() {
    // Add click tracking to all WhatsApp buttons
    const whatsappButtons = document.querySelectorAll('[onclick*="openWhatsApp"], .whatsapp-float, .btn-whatsapp');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            trackEvent('WhatsApp', 'Click', this.className || 'WhatsApp Button');
        });
    });
    
    // Add phone number click handlers
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            trackEvent('Phone', 'Click', this.getAttribute('href'));
        });
    });
}

// Analytics and Event Tracking
function trackEvent(category, action, label) {
    // Google Analytics 4 tracking (if GA is implemented)
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label,
            value: 1
        });
    }
    
    // Console log for development
    console.log(`Event: ${category} - ${action} - ${label}`);
}

// Utility Functions

// Format phone number
function formatPhoneNumber(phone) {
    const cleaned = phone.replace(/\D/g, '');
    
    if (cleaned.length === 11) {
        return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (cleaned.length === 10) {
        return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
    }
    
    return phone;
}

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Scroll to top function
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // ESC key closes mobile menu
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// Handle window resize
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        
        if (navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
}, 250));

// Page visibility API for performance
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when page is not visible
        const animatedElements = document.querySelectorAll('.service-card, .client-card, .testimonial-card');
        animatedElements.forEach(el => {
            el.style.animationPlayState = 'paused';
        });
    } else {
        // Resume animations when page becomes visible
        const animatedElements = document.querySelectorAll('.service-card, .client-card, .testimonial-card');
        animatedElements.forEach(el => {
            if (isInViewport(el)) {
                el.style.animationPlayState = 'running';
            }
        });
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('ByeCupim Website Error:', e.error);
    
    // Track errors (optional)
    trackEvent('Error', 'JavaScript Error', e.error.message);
});

// Service Worker registration (optional for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(function(registration) {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch(function(registrationError) {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}

// ===== TESTIMONIALS CAROUSEL =====

let currentTestimonialIndex = 0;
let testimonialCards = [];
let autoPlayInterval;

// Initialize Testimonials Carousel
function initTestimonialsCarousel() {
    const wrapper = document.getElementById('testimonialsWrapper');
    const indicatorsContainer = document.getElementById('carouselIndicators');

    if (!wrapper || !indicatorsContainer) return;

    testimonialCards = wrapper.querySelectorAll('.testimonial-card');

    // Create indicators
    testimonialCards.forEach((_, index) => {
        const indicator = document.createElement('button');
        indicator.className = 'carousel-indicator';
        indicator.onclick = () => goToTestimonial(index);
        indicatorsContainer.appendChild(indicator);
    });

    // Show first slide
    updateCarousel();

    // Start autoplay
    startAutoPlay();

    // Pause on hover
    const carouselContainer = wrapper.parentElement;
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoPlay);
        carouselContainer.addEventListener('mouseleave', startAutoPlay);
    }
}

// Move carousel
function moveCarousel(direction) {
    currentTestimonialIndex += direction;

    if (currentTestimonialIndex < 0) {
        currentTestimonialIndex = testimonialCards.length - 1;
    } else if (currentTestimonialIndex >= testimonialCards.length) {
        currentTestimonialIndex = 0;
    }

    updateCarousel();
    resetAutoPlay();
}

// Go to specific testimonial
function goToTestimonial(index) {
    currentTestimonialIndex = index;
    updateCarousel();
    resetAutoPlay();
}

// Update carousel position and indicators
function updateCarousel() {
    const wrapper = document.getElementById('testimonialsWrapper');
    const indicators = document.querySelectorAll('.carousel-indicator');

    if (!wrapper) return;

    // Get the first card to calculate dimensions
    const firstCard = wrapper.querySelector('.testimonial-card');
    if (!firstCard) return;

    // Calculate the offset including the gap (2rem = 32px)
    const cardWidth = firstCard.offsetWidth;
    const gapSize = 32; // 2rem in pixels (assuming 1rem = 16px)
    const totalOffset = (cardWidth + gapSize) * currentTestimonialIndex;

    wrapper.style.transform = `translateX(-${totalOffset}px)`;

    // Update indicators
    indicators.forEach((indicator, index) => {
        if (index === currentTestimonialIndex) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
}

// Auto-play functionality
function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        moveCarousel(1);
    }, 5000); // Change slide every 5 seconds
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

function resetAutoPlay() {
    stopAutoPlay();
    startAutoPlay();
}