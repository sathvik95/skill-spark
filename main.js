/**
 * SkillSpark — Commercial Website Template Scripts
 * Handles navigation, scroll animations, counters, 3D tilt, carousel, and 3D showcase cube.
 */

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initFooterYear();
    initNavbarScroll();
    initHeroParallax();
    initScrollReveal();
    initTimelineScroll();
    initAnimatedCounters();
    initCarousel();
    initShowcaseCube();
});

/* ==========================================================================
   1. MOBILE MENU
   ========================================================================== */
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!mobileMenuBtn || !closeMenuBtn || !mobileMenu) return;

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('hidden');
        setTimeout(() => mobileMenu.classList.remove('opacity-0'), 10);
    });

    const closeMenu = () => {
        mobileMenu.classList.add('opacity-0');
        setTimeout(() => mobileMenu.classList.add('hidden'), 300);
    };

    closeMenuBtn.addEventListener('click', closeMenu);
    mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMenu);
    });
}

/* ==========================================================================
   2. DYNAMIC FOOTER YEAR
   ========================================================================== */
function initFooterYear() {
    const yearEl = document.getElementById('site-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

/* ==========================================================================
   3. NAVBAR SCROLL EFFECT
   ========================================================================== */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.remove('py-5', 'bg-glass-green', 'top-8', 'backdrop-blur-md');
            navbar.classList.add('py-3', 'bg-glass-green-dark', 'top-4', 'scale-95', 'backdrop-blur-xl');
        } else {
            navbar.classList.add('py-5', 'bg-glass-green', 'top-8', 'backdrop-blur-md');
            navbar.classList.remove('py-3', 'bg-glass-green-dark', 'top-4', 'scale-95', 'backdrop-blur-xl');
        }
    });
}

/* ==========================================================================
   4. HERO PARALLAX
   ========================================================================== */
function initHeroParallax() {
    const hero = document.querySelector('.hero-section');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        hero.style.backgroundPositionY = `${window.pageYOffset * 0.5}px`;
    });
}

/* ==========================================================================
   5. SCROLL REVEAL
   ========================================================================== */
function initScrollReveal() {
    const hiddenElements = document.querySelectorAll('.reveal');
    if (hiddenElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    hiddenElements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   6. 3D CARD TILT (Exposed globally for inline mouse handlers)
   ========================================================================== */
function handleTilt(e, card) {
    const glow = card.querySelector('.glow');
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    if (glow) {
        glow.style.left = `${x - 100}px`;
        glow.style.top = `${y - 100}px`;
    }
}

function resetTilt(card) {
    card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
}

/* ==========================================================================
   7. VERTICAL TIMELINE SCROLL PROGRESS
   ========================================================================== */
function initTimelineScroll() {
    const section = document.querySelector('.timeline-section');
    const items = document.querySelectorAll('.timeline-item');
    const progressLine = document.getElementById('progress-line');

    if (!section || !progressLine) return;

    const updateTimeline = () => {
        const rect = section.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const sectionHeight = section.offsetHeight;
        const triggerPoint = window.scrollY + window.innerHeight / 2;

        let percentage = ((triggerPoint - sectionTop) / sectionHeight) * 100;
        percentage = Math.max(0, Math.min(100, percentage));
        progressLine.style.height = `${percentage}%`;

        items.forEach((item) => {
            const itemTop = item.getBoundingClientRect().top;
            if (itemTop < window.innerHeight * 0.75) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    };

    window.addEventListener('scroll', updateTimeline);
    updateTimeline();
}

/* ==========================================================================
   8. ANIMATED STATS COUNTERS
   ========================================================================== */
function initAnimatedCounters() {
    const statsSection = document.querySelector('.stats-section');
    const counters = document.querySelectorAll('.counter');
    if (!statsSection || counters.length === 0) return;

    let statsStarted = false;

    const startCounters = () => {
        if (statsStarted) return;
        const rect = statsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            statsStarted = true;
            counters.forEach((counter) => {
                const target = Number(counter.getAttribute('data-target')) || 0;
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current).toLocaleString('en-US');
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = `${target.toLocaleString('en-US')}+`;
                    }
                };
                updateCounter();
            });
        }
    };

    window.addEventListener('scroll', startCounters);
    startCounters();
}

/* ==========================================================================
   9. 3D FEATURED CAROUSEL
   ========================================================================== */
let carouselGoToSlide = () => {};

function goToSlide(index) {
    carouselGoToSlide(index);
}

function initCarousel() {
    const items = document.querySelectorAll('.carousel-item');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (items.length === 0) return;

    let currentIndex = 0;
    let carouselInterval;

    function updateCarousel() {
        const total = items.length;
        items.forEach((item, index) => {
            item.className = 'carousel-item';
            let diff = index - currentIndex;

            if (diff > total / 2) diff -= total;
            if (diff < -total / 2) diff += total;

            if (diff === 0) item.classList.add('active');
            else if (diff === -1) item.classList.add('prev-1');
            else if (diff === -2) item.classList.add('prev-2');
            else if (diff === -3) item.classList.add('prev-3');
            else if (diff === 1) item.classList.add('next-1');
            else if (diff === 2) item.classList.add('next-2');
            else if (diff === 3) item.classList.add('next-3');
            else if (diff < -3) item.classList.add('hide-left');
            else item.classList.add('hide-right');
        });
    }

    function showNext() {
        currentIndex = (currentIndex + 1) % items.length;
        updateCarousel();
        resetTimer();
    }

    function showPrev() {
        currentIndex = (currentIndex - 1 + items.length) % items.length;
        updateCarousel();
        resetTimer();
    }

    function startCarouselTimer() {
        carouselInterval = setInterval(showNext, 5000);
    }

    function resetTimer() {
        clearInterval(carouselInterval);
        startCarouselTimer();
    }

    carouselGoToSlide = (index) => {
        currentIndex = index;
        updateCarousel();
        resetTimer();
    };

    if (nextBtn) nextBtn.addEventListener('click', showNext);
    if (prevBtn) prevBtn.addEventListener('click', showPrev);

    updateCarousel();
    startCarouselTimer();
}

/* ==========================================================================
   10. 3D INTERACTIVE SHOWCASE CUBE (teen.html)
   ========================================================================== */
function initShowcaseCube() {
    const cube = document.getElementById('mediaCube');
    if (!cube) return;

    let rotationY = 0;
    let autoRotateInterval;
    let isDragging = false;
    let startX = 0;

    function rotateCube(angle) {
        const depth = parseInt(
            getComputedStyle(document.documentElement).getPropertyValue('--cuboid-depth'),
            10
        ) || 250;
        cube.style.transform = `translateZ(-${depth / 2}px) rotateY(${angle}deg)`;
    }

    function startAutoRotate() {
        clearInterval(autoRotateInterval);
        autoRotateInterval = setInterval(() => {
            rotationY -= 90;
            cube.style.transition = 'transform 1s cubic-bezier(0.2, 0.8, 0.2, 1)';
            rotateCube(rotationY);
        }, 5000);
    }

    cube.addEventListener('mousedown', (e) => {
        isDragging = true;
        startX = e.clientX;
        clearInterval(autoRotateInterval);
        cube.style.transition = 'none';
        cube.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        rotateCube(rotationY + deltaX * 0.5);
    });

    window.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        isDragging = false;
        cube.style.cursor = 'grab';

        const deltaX = e.clientX - startX;
        rotationY = Math.round((rotationY + deltaX * 0.5) / 90) * 90;
        cube.style.transition = 'transform 0.5s ease-out';
        rotateCube(rotationY);
        startAutoRotate();
    });

    cube.addEventListener('touchstart', (e) => {
        isDragging = true;
        startX = e.touches[0].clientX;
        clearInterval(autoRotateInterval);
        cube.style.transition = 'none';
    });

    window.addEventListener('touchmove', (e) => {
        if (!isDragging) return;
        const deltaX = e.touches[0].clientX - startX;
        rotateCube(rotationY + deltaX * 0.5);
    });

    window.addEventListener('touchend', (e) => {
        if (!isDragging) return;
        isDragging = false;
        const deltaX = e.changedTouches[0].clientX - startX;
        rotationY = Math.round((rotationY + deltaX * 0.5) / 90) * 90;
        cube.style.transition = 'transform 0.5s ease-out';
        rotateCube(rotationY);
        startAutoRotate();
    });

    startAutoRotate();
}
