/* ========================================
   Main JavaScript - GSAP Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Wait for GSAP to load
    if (typeof gsap === 'undefined') {
        console.warn('GSAP not loaded yet, waiting...');
        window.addEventListener('load', initAnimations);
    } else {
        initAnimations();
    }
});

function initAnimations() {
    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);
    
    // Add loaded class for CSS animations
    document.body.classList.add('js-loaded');
    
    // Initialize all animation modules
    initHeader();
    initMobileMenu();
    initHeroAnimations();
    initScrollAnimations();
    initCardHoverEffects();
    initSmoothScroll();
}

/* ========================================
   Header Scroll Effect
   ======================================== */
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    
    let lastScroll = 0;
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        lastScroll = window.scrollY;
        
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (lastScroll > 50) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/* ========================================
   Mobile Menu
   ======================================== */
function initMobileMenu() {
    const burger = document.getElementById('burger');
    const navMenu = document.getElementById('navMenu');
    
    if (!burger || !navMenu) return;
    
    burger.addEventListener('click', () => {
        burger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu on link click
    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // Close menu on outside click
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !burger.contains(e.target)) {
            burger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

/* ========================================
   Hero Animations
   ======================================== */
function initHeroAnimations() {
    const heroContent = document.querySelector('.hero-content');
    const heroVisual = document.querySelector('.hero-visual');
    const heroBadge = document.querySelector('.hero-badge');
    const heroTitle = document.querySelector('.hero-title');
    const heroDescription = document.querySelector('.hero-description');
    const heroButtons = document.querySelector('.hero-buttons');
    const heroStats = document.querySelector('.hero-stats');
    const floatCards = document.querySelectorAll('.hero-float-card');
    
    if (!heroContent) return;
    
    // Create timeline for hero entrance
    const heroTl = gsap.timeline({
        defaults: {
            ease: 'power3.out',
            duration: 1
        }
    });
    
    // Animate hero elements
    heroTl
        .from(heroBadge, {
            opacity: 0,
            y: 20,
            duration: 0.6
        })
        .from(heroTitle, {
            opacity: 0,
            y: 30,
            duration: 0.8
        }, '-=0.4')
        .from(heroDescription, {
            opacity: 0,
            y: 20,
            duration: 0.6
        }, '-=0.5')
        .from(heroButtons, {
            opacity: 0,
            y: 20,
            duration: 0.6
        }, '-=0.4')
        .from(heroStats.children, {
            opacity: 0,
            y: 20,
            stagger: 0.15,
            duration: 0.6
        }, '-=0.4');
    
    // Animate hero visual if exists
    if (heroVisual) {
        heroTl.from(heroVisual, {
            opacity: 0,
            scale: 0.9,
            duration: 1
        }, '-=0.8');
        
        // Animate float cards
        floatCards.forEach((card, index) => {
            gsap.from(card, {
                opacity: 0,
                x: index % 2 === 0 ? -30 : 30,
                y: 20,
                duration: 0.8,
                delay: 1.2 + (index * 0.2),
                ease: 'power3.out'
            });
        });
    }
    
    // Parallax effect on hero background
    const heroGlow = document.querySelector('.hero-glow');
    if (heroGlow) {
        gsap.to(heroGlow, {
            y: -50,
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }
}

/* ========================================
   Scroll Animations
   ======================================== */
function initScrollAnimations() {
    // Animate section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out'
        });
    });
    
    // Animate service cards
    gsap.utils.toArray('.service-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.6,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Animate portfolio cards
    gsap.utils.toArray('.portfolio-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.6,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });
    
    // Animate feature cards
    gsap.utils.toArray('.feature-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            scale: 0.95,
            duration: 0.5,
            delay: index * 0.1,
            ease: 'power3.out'
        });
    });
    
    // Animate testimonial cards
    gsap.utils.toArray('.testimonial-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            duration: 0.6,
            delay: index * 0.15,
            ease: 'power3.out'
        });
    });
    
    // Animate CTA section
    const ctaContent = document.querySelector('.cta-content');
    if (ctaContent) {
        gsap.from(ctaContent.children, {
            scrollTrigger: {
                trigger: ctaContent,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 30,
            stagger: 0.2,
            duration: 0.8,
            ease: 'power3.out'
        });
    }
    
    // Animate stat numbers
    gsap.utils.toArray('.stat-number').forEach(stat => {
        const target = parseInt(stat.textContent);
        if (isNaN(target)) return;
        
        const suffix = stat.textContent.replace(/[0-9]/g, '');
        
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 90%',
                toggleActions: 'play none none none'
            },
            textContent: 0,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            onUpdate: function() {
                const current = Math.round(parseFloat(stat.textContent));
                stat.textContent = current + suffix;
            }
        });
    });
    
    // Parallax effects
    gsap.utils.toArray('.portfolio-placeholder').forEach(placeholder => {
        gsap.to(placeholder, {
            backgroundPositionY: '-20px',
            scrollTrigger: {
                trigger: placeholder,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    });
}

/* ========================================
   Card Hover Effects
   ======================================== */
function initCardHoverEffects() {
    // Service cards magnetic effect
    gsap.utils.toArray('.service-card, .feature-card, .portfolio-card, .testimonial-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.02,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        // Tilt effect
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            gsap.to(card, {
                rotateX: rotateX,
                rotateY: rotateY,
                transformPerspective: 1000,
                duration: 0.3,
                ease: 'power2.out'
            });
        });
        
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                rotateX: 0,
                rotateY: 0,
                duration: 0.5,
                ease: 'elastic.out(1, 0.5)'
            });
        });
    });
}

/* ========================================
   Smooth Scroll
   ======================================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                gsap.to(window, {
                    scrollTo: { y: offsetPosition, autoKill: false },
                    duration: 1,
                    ease: 'power3.inOut'
                });
            }
        });
    });
}

/* ========================================
   Utility Functions
   ======================================== */

// Debounce function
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

// Throttle function
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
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

/* ========================================
   Page Transitions
   ======================================== */
document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip external links, anchors, and javascript:void
        if (!href || href.startsWith('http') || href.startsWith('#') || href.startsWith('javascript:')) {
            return;
        }
        
        // Skip if target is _blank
        if (this.target === '_blank') return;
        
        e.preventDefault();
        
        // Fade out current page
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    });
});

// Fade in on page load
window.addEventListener('pageshow', () => {
    document.body.style.opacity = '1';
});

/* ========================================
   Performance Optimizations
   ======================================== */

// Lazy load images with Intersection Observer
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Prefetch pages on hover
document.querySelectorAll('a[href]').forEach(link => {
    link.addEventListener('mouseenter', function() {
        const href = this.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#')) {
            const prefetchLink = document.createElement('link');
            prefetchLink.rel = 'prefetch';
            prefetchLink.href = href;
            document.head.appendChild(prefetchLink);
        }
    }, { once: true });
});

/* ========================================
   Console Easter Egg
   ======================================== */
console.log('%c🚀 Толмас Муртазоев — Веб-разработчик', 'color: #148cd4; font-size: 20px; font-weight: bold;');
console.log('%cИщете разработчика? Напишите мне: tolmasofficial@gmail.com', 'color: #81bff4; font-size: 14px;');
console.log('%chttps://tolmas07.github.io/', 'color: #043474; font-size: 12px;');