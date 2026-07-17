document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. Scroll Reveal Animations using IntersectionObserver
    const revealElements = document.querySelectorAll('.reveal, section, .feature, .card');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(
        entries,
        observer
    ) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        // Assume CSS has .reveal { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
        // and .reveal.active { opacity: 1; transform: translateY(0); }
        // We'll add base classes just in case they don't exist initially for elements that should animate.
        if (!el.classList.contains('reveal')) {
             el.classList.add('reveal');
        }
        revealOnScroll.observe(el);
    });

    // 3. Mousemove Parallax Effect for Hero Section
    const heroSection = document.querySelector('.hero, #hero, header');
    const parallaxElements = document.querySelectorAll('.parallax');

    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            
            // Apply effect to specific elements
            if (parallaxElements.length > 0) {
                parallaxElements.forEach(el => {
                    const speed = el.getAttribute('data-speed') || 2;
                    el.style.transform = `translateX(${x * speed}px) translateY(${y * speed}px)`;
                });
            } else {
                // Generic subtle background parallax
                heroSection.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
            }
        });
        
        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            if (parallaxElements.length > 0) {
                parallaxElements.forEach(el => {
                    el.style.transform = `translateX(0px) translateY(0px)`;
                    el.style.transition = 'transform 0.5s ease-out';
                    setTimeout(() => { el.style.transition = ''; }, 500);
                });
            } else {
                heroSection.style.backgroundPosition = `50% 50%`;
                heroSection.style.transition = 'background-position 0.5s ease-out';
                setTimeout(() => { heroSection.style.transition = ''; }, 500);
            }
        });
    }
    
    // 4. Interactive Content Blocks (Dynamic hover effects)
    const contentBlocks = document.querySelectorAll('.content-block, .card, .feature');
    contentBlocks.forEach(block => {
        // We inject inline transitions for dynamic feel if not set in CSS
        block.style.transition = block.style.transition || 'transform 0.3s ease, box-shadow 0.3s ease';
        
        block.addEventListener('mouseenter', () => {
            block.style.transform = 'translateY(-10px) scale(1.02)';
            block.style.boxShadow = '0 15px 30px rgba(0,0,0,0.15)';
        });
        
        block.addEventListener('mouseleave', () => {
            block.style.transform = 'translateY(0) scale(1)';
            block.style.boxShadow = '';
        });
    });
    
    // 5. Dynamic Navbar on Scroll
    const navbar = document.querySelector('nav, .navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
                // Ensure navbar transition is smooth
                navbar.style.transition = 'background-color 0.3s ease, padding 0.3s ease';
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
    // 6. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const menuIconPath = document.getElementById('menu-icon-path');

    if (mobileBtn && mobileDrawer && menuIconPath) {
        let isMenuOpen = false;

        mobileBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            
            if (isMenuOpen) {
                // Open menu
                mobileDrawer.classList.remove('translate-x-full');
                // Change icon to X
                menuIconPath.setAttribute('d', 'M6 18L18 6M6 6l12 12');
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            } else {
                // Close menu
                mobileDrawer.classList.add('translate-x-full');
                // Change icon to hamburger
                menuIconPath.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
                document.body.style.overflow = ''; // Restore scrolling
            }
        });
    }
});
