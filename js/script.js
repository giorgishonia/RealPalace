lucide.createIcons();

// ---------------------------------------------------------
// HELPERS
// ---------------------------------------------------------

// Debounce Function
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Simple manual text splitter
const splitText = (element) => {
    if (!element) return;
    const text = element.textContent;
    const chars = text.split('').map(char => {
        return `<span class="char" style="display:inline-block; opacity:0;">${char === ' ' ? '&nbsp;' : char}</span>`;
    }).join('');
    element.innerHTML = chars;
};

// ---------------------------------------------------------
// CUSTOM CURSOR & INTERACTIONS
// ---------------------------------------------------------

const initCursor = () => {
    // Only init cursor on non-touch devices
    if (matchMedia('(hover: none)').matches) return;

    const cursorDot = document.querySelector('.cursor-dot');
    const cursorCircle = document.querySelector('.cursor-circle');
    
    if (!cursorDot || !cursorCircle) return;

    // Smoother movement with GSAP
    window.addEventListener('mousemove', (e) => {
        const { clientX: x, clientY: y } = e;
        
        // Dot moves instantly
        gsap.to(cursorDot, { x: x, y: y, duration: 0.1, ease: 'power2.out' });
        // Circle lags slightly for organic feel
        gsap.to(cursorCircle, { x: x, y: y, duration: 0.4, ease: 'power2.out' });
    });

    // Hover States
    const interactables = document.querySelectorAll('a, button, .residence-row, .logo-trigger, input, select, textarea, .residence-card, .hamburger-btn');
    
    // Debounced Hover Handler
    const handleHoverEnter = debounce((el) => {
         document.body.classList.add('hovering');
         el.classList.add('is-hovered');
    }, 50);

    const handleHoverLeave = debounce((el) => {
         document.body.classList.remove('hovering');
         el.classList.remove('is-hovered');
    }, 50);

    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => handleHoverEnter(el));
        el.addEventListener('mouseleave', () => handleHoverLeave(el));
    });
};

// ---------------------------------------------------------
// MOBILE MENU
// ---------------------------------------------------------
const initMobileMenu = () => {
    const hamburger = document.querySelector('.hamburger-btn');
    const menuOverlay = document.querySelector('.mobile-menu-overlay');
    const menuLinks = document.querySelectorAll('.mobile-nav-link');
    const menuFooter = document.querySelector('.mobile-nav-footer');
    
    if (!hamburger || !menuOverlay) return;

    let isMenuOpen = false;

    hamburger.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        hamburger.classList.toggle('active');

        if (isMenuOpen) {
            // Open Menu
            gsap.to(menuOverlay, {
                y: '0%',
                duration: 1,
                ease: 'power4.inOut'
            });

            // Animate Links
            gsap.to(menuLinks, {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.1,
                delay: 0.4,
                ease: 'power3.out',
                skewY: 0
            });
            
            // From skew
            gsap.fromTo(menuLinks, 
                { skewY: 5 }, 
                { skewY: 0, duration: 1, ease: 'power3.out', delay: 0.4 }
            );

            // Animate Footer
            gsap.to(menuFooter, {
                y: 0,
                opacity: 1,
                duration: 1,
                delay: 0.8,
                ease: 'power3.out'
            });

            // Prevent Body Scroll
            document.body.style.overflow = 'hidden';

        } else {
            // Close Menu
            gsap.to(menuOverlay, {
                y: '-100%',
                duration: 0.8,
                ease: 'power4.inOut',
                delay: 0.2
            });
            
            gsap.to(menuLinks, {
                y: -50,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.in'
            });

            gsap.to(menuFooter, {
                y: 20,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.in'
            });

            // Restore Body Scroll
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking a link
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
             if(isMenuOpen) hamburger.click();
        });
    });
};

// ---------------------------------------------------------
// BACKGROUND IMAGE REVEAL LOGIC
// ---------------------------------------------------------

const initListReveal = () => {
    const rows = document.querySelectorAll('.residence-row');
    
    rows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            // Get target ID
            const targetId = row.getAttribute('data-target');
            // Remove active from all
            document.querySelectorAll('.list-img-reveal').forEach(el => el.classList.remove('active'));
            // Add active to target
            const target = document.getElementById(targetId);
            if(target) target.classList.add('active');
        });
    });

    const listWrapper = document.querySelector('.list-wrapper');
    if (listWrapper) {
        listWrapper.addEventListener('mouseleave', () => {
            document.querySelectorAll('.list-img-reveal').forEach(el => el.classList.remove('active'));
        });
    }
};

// ---------------------------------------------------------
// ANIMATIONS
// ---------------------------------------------------------

const initAnimations = () => {
    const tl = gsap.timeline();

    // 1. Hero Title Stagger
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        tl.from('.hero-title', { 
            y: 100, 
            opacity: 0, 
            duration: 1.5, 
            ease: 'power4.out',
            delay: 0.2
        })
        .from('.hero-line', {
            scaleX: 0,
            duration: 1,
            ease: 'power2.inOut'
        }, "-=1")
        .from('.hero-desc', {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        }, "-=0.8");
    }

    // 2. Navbar Animation
    gsap.from('#navbar', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power2.out',
        delay: 0.5
    });

    ScrollTrigger.create({
        start: "top -100",
        end: 99999,
        toggleClass: {className: "glass-nav", targets: "#navbar"}
    });

    // 3. Parallax Images
    if (document.getElementById('hero-img')) {
        gsap.to('#hero-img', {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: 'header',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    if(document.querySelector('.parallax-img-2')) {
        gsap.to('.parallax-img-2', {
            yPercent: 20,
            ease: 'none',
            scrollTrigger: {
                trigger: '.parallax-img-2',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    // 4. Stagger List/Grid Appearance
    const items = gsap.utils.toArray('.residence-row, .residence-card');
    if (items.length > 0) {
        items.forEach((item, i) => {
            gsap.from(item, {
                scrollTrigger: {
                    trigger: item,
                    start: "top 95%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: (i % 3) * 0.1, // Modulo to stagger nicely in grid view
                ease: "power3.out"
            });
        });
    }

    // 5. Vision Section & General Headers
    gsap.utils.toArray('section h2, section h3').forEach(heading => {
        gsap.from(heading, {
            scrollTrigger: {
                trigger: heading,
                start: "top 90%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 6. Amenities Stagger
    if(document.querySelector('.amenities-grid')) {
        gsap.utils.toArray('.amenity-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: '.amenities-grid',
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.1,
                ease: "power3.out"
            });
        });
    }

    // 7. Timeless Heading Parallax
    if(document.querySelector('.timeless-heading')) {
        gsap.to('.timeless-heading', {
            yPercent: 100,
            ease: 'none',
            scrollTrigger: {
                trigger: '.timeless-heading',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });
    }

    // 8. Footer Reveal
    const footer = document.querySelector('footer');
    if (footer) {
        gsap.from(footer.querySelectorAll('div'), {
            scrollTrigger: {
                trigger: footer,
                start: "top 90%",
            },
            y: 30,
            opacity: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power2.out"
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initMobileMenu();
    initListReveal();
    initAnimations();
});
