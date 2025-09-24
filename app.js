document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initNavigation();
    initScrollAnimations();
    initCounterAnimations();
    initSmoothScrolling();
    initProgressBar();
    initInteractiveFeatures();
    initKeyboardNavigation();
    
    console.log('AgriPredict Connect application initialized');
});

// Navigation and progress tracking
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');
    
    // Handle scroll effects
    let lastScrollTop = 0;
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add scrolled class for navbar styling
        if (scrollTop > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Update active navigation item
        updateActiveNavigation();
        
        lastScrollTop = scrollTop;
    }, 16));
    
    function updateActiveNavigation() {
        let current = '';
        const scrollPosition = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }
}

// Progress bar functionality
function initProgressBar() {
    const progressBar = document.getElementById('progress-fill');
    
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const documentHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (scrollTop / documentHeight) * 100;
        
        progressBar.style.width = Math.min(scrolled, 100) + '%';
    }, 16));
}

// Smooth scrolling for navigation links
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Add focus for accessibility
                targetElement.focus({ preventScroll: true });
            }
        });
    });
}

// Scroll-triggered animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const fadeObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Stagger animations for grouped elements
                const siblings = entry.target.parentElement.children;
                if (siblings.length > 1) {
                    Array.from(siblings).forEach((sibling, index) => {
                        if (sibling.classList.contains('fade-in')) {
                            setTimeout(() => {
                                sibling.classList.add('visible');
                            }, index * 100);
                        }
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe elements for fade-in animations
    const animatableElements = document.querySelectorAll(`
        .research-stat, .crisis-stat, .chain-step, .component, .spec,
        .phase, .risk-strategy, .capability, .metric-card, .alignment-card,
        .beneficiary, .interest-category, .benefit-point, .proof-point,
        .advantage, .step, .context-point
    `);
    
    animatableElements.forEach(el => {
        el.classList.add('fade-in');
        fadeObserver.observe(el);
    });
    
    // Special handling for phase timeline
    const phases = document.querySelectorAll('.phase');
    phases.forEach((phase, index) => {
        setTimeout(() => {
            if (index === 0) phase.classList.add('active');
        }, 500);
    });
}

// Counter animations
function initCounterAnimations() {
    const counters = document.querySelectorAll('[data-target]');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                animateCounter(entry.target);
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.7
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    element.classList.add('counting');
    
    const timer = setInterval(function() {
        current += increment;
        
        if (current >= target) {
            current = target;
            clearInterval(timer);
            element.classList.remove('counting');
            
            // Add completion effect
            element.style.transform = 'scale(1.1)';
            setTimeout(() => {
                element.style.transform = 'scale(1)';
            }, 200);
        }
        
        // Format numbers appropriately
        let displayValue;
        if (target >= 1000) {
            displayValue = Math.floor(current).toLocaleString();
        } else if (target % 1 !== 0) {
            displayValue = current.toFixed(1);
        } else {
            displayValue = Math.floor(current);
        }
        
        element.textContent = displayValue;
    }, 16);
}

// Interactive features and enhancements
function initInteractiveFeatures() {
    // Add hover effects to interactive elements
    addHoverEffects();
    
    // Add click interactions for expandable content
    addExpandableContent();
    
    // Add floating action button for quick navigation
    addFloatingNavigation();
    
    // Initialize tooltips and enhanced interactions
    initEnhancedInteractions();
}

function addHoverEffects() {
    // Enhanced card hover effects
    const interactiveCards = document.querySelectorAll(`
        .crisis-stat, .metric-card, .alignment-card, .component,
        .phase, .interest-category, .proof-point
    `);
    
    interactiveCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(26, 54, 93, 0.2)';
            this.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
            this.style.zIndex = '';
        });
    });
    
    // Special hover effects for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

function addExpandableContent() {
    // Make certain elements expandable for more detail
    const expandableElements = document.querySelectorAll(`
        .context-point, .capability, .benefit-point,
        .risk-strategy, .advantage
    `);
    
    expandableElements.forEach(element => {
        element.style.cursor = 'pointer';
        element.setAttribute('title', 'Click for more details');
        
        element.addEventListener('click', function() {
            this.classList.toggle('expanded');
            
            if (this.classList.contains('expanded')) {
                this.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
                this.style.borderLeftWidth = '6px';
                this.style.borderLeftColor = '#1a365d';
                this.style.transform = 'scale(1.02)';
                this.style.zIndex = '5';
            } else {
                this.style.backgroundColor = '';
                this.style.borderLeftWidth = '';
                this.style.borderLeftColor = '';
                this.style.transform = '';
                this.style.zIndex = '';
            }
        });
    });
}

function addFloatingNavigation() {
    // Create floating navigation for quick section jumping
    const floatingNav = document.createElement('div');
    floatingNav.className = 'floating-nav';
    floatingNav.innerHTML = `
        <div class="floating-nav-toggle">📋</div>
        <div class="floating-nav-menu">
            <a href="#introduction" title="Introduction">1</a>
            <a href="#problem" title="Problem">2</a>
            <a href="#solution" title="Solution">3</a>
            <a href="#implementation" title="Implementation">4</a>
            <a href="#impact" title="Impact">5</a>
            <a href="#connection" title="Japan Connection">6</a>
            <a href="#conclusion" title="Conclusion">7</a>
        </div>
    `;
    
    document.body.appendChild(floatingNav);
    
    // Toggle functionality
    const toggle = floatingNav.querySelector('.floating-nav-toggle');
    const menu = floatingNav.querySelector('.floating-nav-menu');
    
    toggle.addEventListener('click', function() {
        floatingNav.classList.toggle('open');
    });
    
    // Hide when scrolling
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        floatingNav.style.opacity = '0.3';
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            floatingNav.style.opacity = '1';
        }, 1000);
    });
}

function initEnhancedInteractions() {
    // Add ripple effect to buttons and interactive elements
    const interactiveElements = document.querySelectorAll(`
        .crisis-stat, .metric-card, .phase, .proof-point,
        .step, .alignment-card
    `);
    
    interactiveElements.forEach(element => {
        element.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Add loading states for counter animations
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        counter.addEventListener('animationstart', function() {
            this.style.background = 'linear-gradient(45deg, #1a365d, #ffd700, #1a365d)';
            this.style.backgroundSize = '200% 200%';
            this.style.animation = 'gradient-shift 1s ease infinite';
        });
    });
}

function createRippleEffect(e, element) {
    const ripple = document.createElement('div');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 215, 0, 0.3);
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        z-index: 1000;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Keyboard navigation support
function initKeyboardNavigation() {
    let isKeyboardUser = false;
    
    // Detect keyboard usage
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            isKeyboardUser = true;
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', function() {
        isKeyboardUser = false;
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Section navigation with arrow keys
    document.addEventListener('keydown', function(e) {
        if (!isKeyboardUser) return;
        
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const currentIndex = sections.findIndex(section => {
            const rect = section.getBoundingClientRect();
            return rect.top <= 100 && rect.bottom > 100;
        });
        
        let nextIndex;
        if (e.key === 'ArrowDown' || (e.key === 'Tab' && e.shiftKey === false)) {
            e.preventDefault();
            nextIndex = Math.min(currentIndex + 1, sections.length - 1);
        } else if (e.key === 'ArrowUp' || (e.key === 'Tab' && e.shiftKey === true)) {
            e.preventDefault();
            nextIndex = Math.max(currentIndex - 1, 0);
        }
        
        if (nextIndex !== undefined && sections[nextIndex]) {
            sections[nextIndex].scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update focus
            const firstFocusable = sections[nextIndex].querySelector('h2, h3, [tabindex], a, button');
            if (firstFocusable) {
                firstFocusable.focus({ preventScroll: true });
            }
        }
    });
    
    // Enhanced focus management
    const focusableElements = document.querySelectorAll(`
        a, button, [tabindex], .crisis-stat, .metric-card,
        .phase, .alignment-card, .interest-category
    `);
    
    focusableElements.forEach(element => {
        element.addEventListener('focus', function() {
            this.style.outline = '3px solid #ffd700';
            this.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', function() {
            this.style.outline = '';
            this.style.outlineOffset = '';
        });
    });
}

// Utility functions
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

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

// Performance optimizations
function initPerformanceOptimizations() {
    // Lazy load images if any are added
    if ('IntersectionObserver' in window) {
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
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Error handling and fallbacks
window.addEventListener('error', function(e) {
    console.error('Application error:', e.error);
    
    // Fallback for counter animations
    const counters = document.querySelectorAll('[data-target]:not(.animated)');
    counters.forEach(counter => {
        if (!counter.textContent || counter.textContent === '0') {
            counter.textContent = counter.getAttribute('data-target');
            counter.classList.add('animated');
        }
    });
});

// Loading completion
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Staggered hero animations
    const heroElements = document.querySelectorAll(`
        .hero-title, .hero-subtitle, .tagline, 
        .student-card, .value-prop
    `);
    
    heroElements.forEach((element, index) => {
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 300 + 500);
    });
    
    // Initialize performance optimizations
    initPerformanceOptimizations();
    
    console.log('AgriPredict Connect fully loaded');
});

// Add dynamic CSS for enhanced features
const dynamicStyles = `
    .keyboard-navigation *:focus {
        outline: 3px solid #ffd700 !important;
        outline-offset: 2px !important;
    }
    
    .floating-nav {
        position: fixed;
        right: 20px;
        bottom: 20px;
        z-index: 1000;
        transition: all 0.3s ease;
    }
    
    .floating-nav-toggle {
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #1a365d, #2c5282);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(26, 54, 93, 0.3);
        transition: all 0.3s ease;
    }
    
    .floating-nav-toggle:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(26, 54, 93, 0.4);
    }
    
    .floating-nav-menu {
        position: absolute;
        bottom: 60px;
        right: 0;
        background: rgba(26, 54, 93, 0.95);
        border-radius: 10px;
        padding: 10px;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        backdrop-filter: blur(10px);
    }
    
    .floating-nav.open .floating-nav-menu {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }
    
    .floating-nav-menu a {
        display: block;
        width: 30px;
        height: 30px;
        background: rgba(255, 215, 0, 0.2);
        color: #ffd700;
        text-decoration: none;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 5px 0;
        transition: all 0.3s ease;
        font-weight: bold;
        font-size: 0.9rem;
    }
    
    .floating-nav-menu a:hover {
        background: #ffd700;
        color: #1a365d;
        transform: scale(1.2);
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    @keyframes gradient-shift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
    }
    
    .expanded {
        transition: all 0.3s ease !important;
    }
    
    .hero-title, .hero-subtitle, .tagline, .student-card, .value-prop {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease-out;
    }
    
    .loaded .hero-title, .loaded .hero-subtitle, .loaded .tagline,
    .loaded .student-card, .loaded .value-prop {
        opacity: 1;
        transform: translateY(0);
    }
    
    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
        }
        
        .fade-in {
            opacity: 1 !important;
            transform: none !important;
        }
    }
    
    @media (max-width: 768px) {
        .floating-nav {
            right: 15px;
            bottom: 15px;
        }
        
        .floating-nav-toggle {
            width: 45px;
            height: 45px;
            font-size: 1rem;
        }
        
        .floating-nav-menu a {
            width: 35px;
            height: 35px;
            font-size: 0.8rem;
        }
    }
    
    .scrolled {
        background: rgba(26, 54, 93, 0.98) !important;
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.15) !important;
    }
    
    .lazy {
        opacity: 0;
        transition: opacity 0.3s;
    }
    
    .lazy.loaded {
        opacity: 1;
    }
`;

// Inject dynamic styles
const styleSheet = document.createElement('style');
styleSheet.textContent = dynamicStyles;
document.head.appendChild(styleSheet);

// Print optimizations
window.addEventListener('beforeprint', function() {
    // Ensure all counters show final values before printing
    const counters = document.querySelectorAll('[data-target]');
    counters.forEach(counter => {
        counter.textContent = counter.getAttribute('data-target');
    });
    
    // Ensure all animations are visible
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => {
        el.classList.add('visible');
    });
});

// Accessibility announcements
function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
        document.body.removeChild(announcement);
    }, 1000);
}

// Section completion tracking
let completedSections = new Set();

function trackSectionCompletion() {
    const sections = document.querySelectorAll('section[id]');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && entry.intersectionRatio > 0.8) {
                const sectionId = entry.target.id;
                if (!completedSections.has(sectionId)) {
                    completedSections.add(sectionId);
                    
                    // Update progress indication
                    const progress = (completedSections.size / sections.length) * 100;
                    
                    if (progress === 100) {
                        announceToScreenReader('Presentation completed. Thank you for your attention.');
                    }
                }
            }
        });
    }, { threshold: 0.8 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Initialize section tracking
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(trackSectionCompletion, 2000);
});

// Export for potential testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        initScrollAnimations,
        initCounterAnimations,
        animateCounter,
        throttle,
        debounce
    };
}