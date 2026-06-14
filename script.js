/**
 * ==========================================================================
 * PORTFOLIO APPLICATION CORE CONTROLLER LIFECYCLE INTERACTION MOTOR
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Vector Icon Engines via Lucide Core Package CDN
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Initialize UI Engines & View State Triggers
    initFallingSquaresEngine();
    initMobileNavigationControl();
    initScrollRevealAnimationObserver();
    initThemeToggle();
    initSmoothScrollEngine(); 
});

/**
 * 00. High-Performance Falling Square Box Engine
 */
function initFallingSquaresEngine() {
    const canvasContainer = document.getElementById('falling-boxes-canvas');
    if (!canvasContainer) return;

    const boxCount = 18; 
    const maxViewportWidth = window.innerWidth;

    for (let i = 0; i < boxCount; i++) {
        const boxSquare = document.createElement('div');
        boxSquare.classList.add('falling-square');

        const elementSize = Math.floor(Math.random() * 55) + 20; 
        const axisPositionX = Math.random() * maxViewportWidth;
        const speedDuration = Math.random() * 3.5 + 4; 
        const executionDelay = Math.random() * 3000; 

        boxSquare.style.width = `${elementSize}px`;
        boxSquare.style.height = `${elementSize}px`;
        boxSquare.style.left = `${axisPositionX}px`;
        boxSquare.style.animationDuration = `${speedDuration}s`;
        boxSquare.style.animationDelay = `${executionDelay}ms`;

        boxSquare.addEventListener('animationend', () => {
            boxSquare.remove();
        });

        canvasContainer.appendChild(boxSquare);
    }
}

/**
 * 01. Mobile Nav Drawer Overlay Layout Management Engine
 */
function initMobileNavigationControl() {
    const mobileToggleBtn = document.getElementById('mobile-toggle-btn');
    const mobileNavMenu = document.getElementById('mobile-nav-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');

    if (!mobileToggleBtn || !mobileNavMenu) return;

    mobileToggleBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        mobileNavMenu.classList.toggle('open');
        
        if (mobileNavMenu.classList.contains('open')) {
            mobileToggleBtn.style.color = '#10b981';
        } else {
            mobileToggleBtn.style.color = '';
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });

    document.addEventListener('click', (event) => {
        if (!mobileNavMenu.contains(event.target) && event.target !== mobileToggleBtn) {
            closeMobileMenu();
        }
    });

    function closeMobileMenu() {
        mobileNavMenu.classList.remove('open');
        mobileToggleBtn.style.color = '';
    }
}

/**
 * 01B. Premium Eased Smooth Scroll Engine with Sticky Header Offset Handling
 */
function initSmoothScrollEngine() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            const headerOffset = 80; 
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    });
}

/**
 * 02. Infinite Repeatable Reveal Pipeline via Native Intersection Observer
 */
function initScrollRevealAnimationObserver() {
    const sectionsToReveal = document.querySelectorAll('.reveal');

    // Threshold optimized to trigger instantly as soon as section edges pass the screen bounds
    const observerOptions = {
        root: null, 
        threshold: 0.05, 
        rootMargin: '0px 0px -40px 0px' 
    };

    const revealCallback = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            } else {
                // Allows bidirectional resetting when scrolling away up or down
                entry.target.classList.remove('active');
            }
        });
    };

    const targetObserver = new IntersectionObserver(revealCallback, observerOptions);

    sectionsToReveal.forEach(section => {
        targetObserver.observe(section);
    });

    setTimeout(() => {
        const heroCodeWidget = document.querySelector('.hero-syntax-right.reveal');
        if (heroCodeWidget) {
            heroCodeWidget.classList.add('active');
        }
    }, 150);
}

/**
 * 03. Light / Dark Theme Mode Toggle System Manager
 */
function initThemeToggle() {
    const toggleBtn = document.querySelector('.theme-toggle');
    const icon = document.querySelector('.theme-toggle-icon');

    if (!toggleBtn || !icon) return;

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        icon.textContent = '☀️';
    } else {
        document.body.classList.remove('light-mode');
        icon.textContent = '🌙';
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const isLight = document.body.classList.contains('light-mode');

        if (isLight) {
            icon.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        } else {
            icon.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });
}