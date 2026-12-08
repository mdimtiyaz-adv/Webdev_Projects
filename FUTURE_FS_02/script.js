/* ==========================================
   CHIYA WALLAH — JavaScript + GSAP Animations
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ---- Register GSAP ScrollTrigger ----
    gsap.registerPlugin(ScrollTrigger);

    // ========================================
    // NAVIGATION
    // ========================================
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    // Scroll-based navbar background
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ========================================
    // HERO ANIMATIONS
    // ========================================
    const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTL
        .to('.hero-tagline', { opacity: 1, y: 0, duration: 0.8 }, 0.3)
        .to('.title-line:first-child', { opacity: 1, y: 0, duration: 0.8 }, 0.5)
        .to('.title-accent', { opacity: 1, y: 0, duration: 1, ease: 'power4.out' }, 0.7)
        .to('.title-nepali', { opacity: 0.6, y: 0, duration: 0.8 }, 1)
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.8 }, 1.2)
        .to('.hero-buttons', { opacity: 1, y: 0, duration: 0.8 }, 1.4)
        .to('.hero-scroll', { opacity: 1, duration: 0.6 }, 1.8);

    // Set initial states for hero elements
    gsap.set(['.hero-tagline', '.title-line', '.title-accent', '.title-nepali', '.hero-subtitle', '.hero-buttons'], {
        y: 30,
    });

    // ---- Floating Particles ----
    const particlesContainer = document.getElementById('heroParticles');
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.classList.add('hero-particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = (Math.random() * 4 + 2) + 'px';
        particle.style.height = particle.style.width;
        particlesContainer.appendChild(particle);

        gsap.to(particle, {
            y: -100 - Math.random() * 200,
            x: (Math.random() - 0.5) * 100,
            opacity: 0,
            duration: 4 + Math.random() * 4,
            repeat: -1,
            delay: Math.random() * 4,
            ease: 'none',
        });
    }

    // ========================================
    // ABOUT SECTION ANIMATIONS
    // ========================================
    gsap.from('.about-image-wrapper', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 75%',
        },
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
    });

    gsap.from('.about-content', {
        scrollTrigger: {
            trigger: '.about',
            start: 'top 75%',
        },
        x: 60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2,
    });

    gsap.from('.stat', {
        scrollTrigger: {
            trigger: '.about-stats',
            start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.6,
        ease: 'power3.out',
    });

    // ========================================
    // MENU SECTION
    // ========================================

    // Menu Tab Filtering
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuCards = document.querySelectorAll('.menu-card');

    function filterMenu(category) {
        menuCards.forEach(card => {
            if (card.dataset.category === category) {
                card.classList.remove('hidden');
                gsap.fromTo(card, 
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
                );
            } else {
                card.classList.add('hidden');
            }
        });
    }

    menuTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            menuTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            filterMenu(tab.dataset.category);
        });
    });

    // Initialize with first category
    filterMenu('chiya');

    // Menu section title animation
    gsap.from('.menu .section-header', {
        scrollTrigger: {
            trigger: '.menu',
            start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
    });

    // ========================================
    // GALLERY ANIMATIONS — Enhanced
    // ========================================
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach((item, index) => {
        gsap.fromTo(item,
            {
                opacity: 0,
                scale: 0.85,
                y: 50,
            },
            {
                scrollTrigger: {
                    trigger: item,
                    start: 'top 85%',
                },
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.7,
                delay: index * 0.1,
                ease: 'back.out(1.4)',
            }
        );
    });

    // Gallery hover glow effect
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            gsap.to(item, {
                boxShadow: '0 0 30px rgba(212, 168, 67, 0.2)',
                duration: 0.3,
            });
        });
        item.addEventListener('mouseleave', () => {
            gsap.to(item, {
                boxShadow: '0 0 0px rgba(212, 168, 67, 0)',
                duration: 0.3,
            });
        });
    });

    // ========================================
    // TESTIMONIALS CAROUSEL
    // ========================================
    const track = document.getElementById('testimonialTrack');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('testPrev');
    const nextBtn = document.getElementById('testNext');
    let currentSlide = 0;
    const totalSlides = 3;

    function goToSlide(index) {
        currentSlide = index;
        gsap.to(track, {
            x: `-${index * 100}%`,
            duration: 0.5,
            ease: 'power2.inOut',
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
    }

    nextBtn.addEventListener('click', () => {
        goToSlide((currentSlide + 1) % totalSlides);
    });

    prevBtn.addEventListener('click', () => {
        goToSlide((currentSlide - 1 + totalSlides) % totalSlides);
    });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => goToSlide(i));
    });

    // Auto-slide every 5 seconds
    let autoSlide = setInterval(() => {
        goToSlide((currentSlide + 1) % totalSlides);
    }, 5000);

    // Pause auto-slide on hover
    const slider = document.getElementById('testimonialSlider');
    slider.addEventListener('mouseenter', () => clearInterval(autoSlide));
    slider.addEventListener('mouseleave', () => {
        autoSlide = setInterval(() => {
            goToSlide((currentSlide + 1) % totalSlides);
        }, 5000);
    });

    // ========================================
    // CONTACT ANIMATIONS — Enhanced (mobile-safe)
    // ========================================
    const contactCards = document.querySelectorAll('.contact-card');
    const isMobile = window.matchMedia('(max-width: 768px)').matches;

    contactCards.forEach((card, index) => {
        gsap.fromTo(card,
            {
                opacity: 0,
                y: isMobile ? 30 : 0,
                x: isMobile ? 0 : -40,
                rotateY: isMobile ? 0 : 10,
            },
            {
                scrollTrigger: {
                    trigger: '.contact',
                    start: 'top 80%',
                },
                opacity: 1,
                y: 0,
                x: 0,
                rotateY: 0,
                duration: 0.6,
                delay: index * 0.1,
                ease: 'power3.out',
            }
        );
    });

    gsap.fromTo('.contact-form-wrapper',
        {
            opacity: 0,
            y: isMobile ? 30 : 0,
            x: isMobile ? 0 : 40,
            rotateY: isMobile ? 0 : -10,
        },
        {
            scrollTrigger: {
                trigger: '.contact-form-wrapper',
                start: 'top 85%',
            },
            opacity: 1,
            y: 0,
            x: 0,
            rotateY: 0,
            duration: 0.8,
            delay: 0.2,
            ease: 'power3.out',
        }
    );

    // Contact card hover animation
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                scale: 1.02,
                borderColor: 'rgba(212, 168, 67, 0.35)',
                duration: 0.25,
                ease: 'power2.out',
            });
        });
        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                scale: 1,
                borderColor: 'rgba(255, 248, 240, 0.06)',
                duration: 0.25,
                ease: 'power2.out',
            });
        });
    });

    // ========================================
    // FORM HANDLING
    // ========================================
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('formSubmit');

        // Button success animation
        gsap.to(submitBtn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                submitBtn.textContent = '✓ Reserved!';
                submitBtn.style.background = '#6B7B5E';
                submitBtn.style.pointerEvents = 'none';

                gsap.fromTo(submitBtn, { scale: 0.95 }, { scale: 1, duration: 0.3, ease: 'back.out(2)' });

                setTimeout(() => {
                    submitBtn.textContent = 'Reserve Now';
                    submitBtn.style.background = '';
                    submitBtn.style.pointerEvents = '';
                    contactForm.reset();
                }, 3000);
            }
        });
    });

    // ========================================
    // GENERAL SECTION ANIMATIONS
    // ========================================
    document.querySelectorAll('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
            },
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: 'power3.out',
        });
    });

    // Footer stagger animation
    gsap.from('.footer-grid > div', {
        scrollTrigger: {
            trigger: '.footer',
            start: 'top 90%',
        },
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.6,
        ease: 'power3.out',
    });

});

