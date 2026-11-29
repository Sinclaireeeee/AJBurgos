// --- THEME TOGGLE LOGIC ---
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('i');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    if (document.body.classList.contains('light-mode')) {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
});

// --- NAVBAR & MOBILE MENU SETUP ---
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const hamburgerIcon = hamburger.querySelector('i');
const closeMenuBtn = document.getElementById('close-menu-btn');
const allAnchorLinks = document.querySelectorAll('a[href^="#"]'); // ✅ Grab ALL anchor links

let savedScrollY = 0;

function openMenu() {
    savedScrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.style.setProperty('--scroll-y', `${savedScrollY}px`);
    document.body.classList.add('menu-open');

    hamburger.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    hamburgerIcon.classList.replace('fa-bars', 'fa-xmark');
}

function closeMenu(restoreScroll = true) {
    document.body.classList.remove('menu-open');

    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburgerIcon.classList.replace('fa-xmark', 'fa-bars');

    if (restoreScroll) {
        window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
    }
}

hamburger.addEventListener('click', () => {
    if (document.body.classList.contains('menu-open')) {
        closeMenu();
    } else {
        openMenu();
    }
});

if (closeMenuBtn) {
    closeMenuBtn.addEventListener('click', () => closeMenu());
}

// ✅ THE FIX: Handle ALL internal anchor links smoothly (PC & Mobile)
allAnchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (!targetId || targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (!targetElement) return;

        // Stop the browser's native jump-to-top behavior
        e.preventDefault(); 

        // If mobile menu is open, close it WITHOUT restoring scroll yet
        if (document.body.classList.contains('menu-open')) {
            closeMenu(false);
            // Instantly restore to the position where the menu was opened
            window.scrollTo({ top: savedScrollY, left: 0, behavior: 'instant' });
        }

        // Wait a frame for layout to settle, then smooth-scroll from current position to target
        requestAnimationFrame(() => {
            const navH = navbar.offsetHeight;
            // If clicking Home, just go to 0. Otherwise, calculate target minus navbar height.
            const targetY = targetId === '#home' ? 0 : targetElement.getBoundingClientRect().top + window.scrollY - navH;
            
            window.scrollTo({ top: targetY, behavior: 'smooth' });
            
            // Update URL hash without causing a jump
            if (history.pushState) {
                history.pushState(null, null, targetId);
            } else {
                location.hash = targetId;
            }
        });
    });
});

document.addEventListener('click', (e) => {
    if (document.body.classList.contains('menu-open')) {
        if (!navbar.contains(e.target)) closeMenu();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && document.body.classList.contains('menu-open')) {
        closeMenu();
    }
});

// --- ACTIVE SECTION HIGHLIGHT ---
const sections = document.querySelectorAll('header[id], section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

function updateActiveSection() {
    const navH = navbar.offsetHeight;
    const viewTop = navH;
    const viewBottom = window.innerHeight;
    const viewHeight = viewBottom - viewTop;

    let bestId = '';
    let bestVisible = 0;

    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, viewTop);
        const visibleBottom = Math.min(rect.bottom, viewBottom);
        const visible = Math.max(0, visibleBottom - visibleTop);

        if (visible > bestVisible) {
            bestVisible = visible;
            bestId = section.id;
        }
    });

    if (bestId && bestVisible >= viewHeight * 0.5) {
        navLinks.forEach(link => {
            link.classList.toggle(
                'active',
                link.getAttribute('href') === `#${bestId}`
            );
        });
    }
}

let ticking = false;

function handleScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            navbar.classList.toggle('scrolled', window.scrollY > 50);
            updateActiveSection();
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// --- CONTENT REVEAL ANIMATIONS ---
const revealItems = document.querySelectorAll(
    '.reveal-item, .reveal-horizontal, .reveal-left, .reveal-right'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: "0px 0px -80px 0px"
});

revealItems.forEach(item => revealObserver.observe(item));

// --- INNER PROJECT CAROUSEL ---
const carousels = document.querySelectorAll('.project-carousel');

carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = carousel.querySelector('.next-btn');
    const prevBtn = carousel.querySelector('.prev-btn');
    
    if (slides.length <= 1) {
        if (nextBtn) nextBtn.style.display = 'none';
        if (prevBtn) prevBtn.style.display = 'none';
        return;
    }

    let currentIndex = 0;

    const updateCarousel = (index) => {
        slides.forEach(slide => slide.classList.remove('active'));
        slides[index].classList.add('active');
    };

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.preventDefault(); 
            currentIndex = (currentIndex + 1) % slides.length;
            updateCarousel(currentIndex);
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            updateCarousel(currentIndex);
        });
    }
});

// --- OUTER PROJECT CAROUSEL + MOBILE DOTS ---
const projectsWrapper = document.querySelector('.projects-wrapper');
const prevProjectBtn = document.querySelector('.prev-project-btn');
const nextProjectBtn = document.querySelector('.next-project-btn');
const projectsDots = document.getElementById('projects-dots');

if (projectsWrapper && prevProjectBtn && nextProjectBtn) {
    
    const updateButtonVisibility = () => {
        if (projectsWrapper.scrollWidth <= projectsWrapper.clientWidth) {
            prevProjectBtn.style.opacity = '0';
            prevProjectBtn.style.pointerEvents = 'none';
            nextProjectBtn.style.opacity = '0';
            nextProjectBtn.style.pointerEvents = 'none';
            return;
        }

        if (projectsWrapper.scrollLeft <= 5) {
            prevProjectBtn.style.opacity = '0';
            prevProjectBtn.style.pointerEvents = 'none';
        } else {
            prevProjectBtn.style.opacity = '1';
            prevProjectBtn.style.pointerEvents = 'auto';
        }

        if (projectsWrapper.scrollLeft + projectsWrapper.clientWidth >= projectsWrapper.scrollWidth - 5) {
            nextProjectBtn.style.opacity = '0';
            nextProjectBtn.style.pointerEvents = 'none';
        } else {
            nextProjectBtn.style.opacity = '1';
            nextProjectBtn.style.pointerEvents = 'auto';
        }
    };

    updateButtonVisibility();
    window.addEventListener('resize', updateButtonVisibility);
    projectsWrapper.addEventListener('scroll', updateButtonVisibility);

    nextProjectBtn.addEventListener('click', () => {
        const scrollAmount = projectsWrapper.clientWidth + 30; 
        projectsWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    prevProjectBtn.addEventListener('click', () => {
        const scrollAmount = projectsWrapper.clientWidth + 30;
        projectsWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });
}

// --- MOBILE PAGINATION DOTS ---
if (projectsWrapper && projectsDots) {
    const projectCards = projectsWrapper.querySelectorAll('.project-card');

    projectCards.forEach((card, i) => {
        const dot = document.createElement('button');
        dot.classList.add('projects-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to project ${i + 1}`);
        dot.addEventListener('click', () => {
            const target = card.offsetLeft - projectsWrapper.offsetLeft;
            projectsWrapper.scrollTo({ left: target, behavior: 'smooth' });
        });
        projectsDots.appendChild(dot);
    });

    const dots = projectsDots.querySelectorAll('.projects-dot');

    projectsWrapper.addEventListener('scroll', () => {
        const scrollPos = projectsWrapper.scrollLeft;
        const cardWidth = projectsWrapper.clientWidth;

        if (cardWidth === 0) return;

        let activeIndex = Math.round(scrollPos / (cardWidth + 30));
        if (activeIndex >= dots.length) activeIndex = dots.length - 1;
        if (activeIndex < 0) activeIndex = 0;

        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === activeIndex);
        });
    }, { passive: true });
}

// --- LIGHTBOX ---
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.querySelector('.close-lightbox');
const prevLightboxBtn = document.querySelector('.prev-lightbox-btn');
const nextLightboxBtn = document.querySelector('.next-lightbox-btn');
const allSlides = document.querySelectorAll('.slide');

let currentLightboxSlides = [];
let currentLightboxIndex = 0;

const updateLightboxImage = (index) => {
    lightboxImg.src = currentLightboxSlides[index].src;
    currentLightboxSlides.forEach(s => s.classList.remove('active'));
    currentLightboxSlides[index].classList.add('active');
};

allSlides.forEach(slide => {
    slide.addEventListener('click', () => {
        if (slide.classList.contains('active')) {
            const parentCarousel = slide.closest('.project-carousel');
            currentLightboxSlides = Array.from(parentCarousel.querySelectorAll('.slide'));
            currentLightboxIndex = currentLightboxSlides.indexOf(slide);
            
            if (currentLightboxSlides.length > 1) {
                prevLightboxBtn.style.display = 'flex';
                nextLightboxBtn.style.display = 'flex';
            } else {
                prevLightboxBtn.style.display = 'none';
                nextLightboxBtn.style.display = 'none';
            }

            lightboxImg.src = slide.src;
            lightbox.classList.add('show');
        }
    });
});

nextLightboxBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentLightboxSlides.length > 1) {
        currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxSlides.length;
        updateLightboxImage(currentLightboxIndex);
    }
});

prevLightboxBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (currentLightboxSlides.length > 1) {
        currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxSlides.length) % currentLightboxSlides.length;
        updateLightboxImage(currentLightboxIndex);
    }
});

closeLightbox.addEventListener('click', () => { lightbox.classList.remove('show'); });

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('show');
});

document.addEventListener('keydown', (e) => {
    if (lightbox.classList.contains('show')) {
        if (e.key === 'ArrowRight') nextLightboxBtn.click();
        if (e.key === 'ArrowLeft') prevLightboxBtn.click();
        if (e.key === 'Escape') lightbox.classList.remove('show');
    }
});

let touchStartX = 0;
let touchEndX = 0;

lightbox.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, {passive: true});

lightbox.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, {passive: true});

const handleSwipe = () => {
    const swipeThreshold = 50;
    if (touchEndX < touchStartX - swipeThreshold) nextLightboxBtn.click();
    if (touchEndX > touchStartX + swipeThreshold) prevLightboxBtn.click();
};

// --- CONTACT FORM ---
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault(); 
        
        const btn = contactForm.querySelector('.submit-btn');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 8px;"></i>';
        btn.style.pointerEvents = 'none';
        
        const formData = new FormData(contactForm);
        
        fetch(contactForm.action, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' }
        })
        .then(response => {
            if (response.ok) {
                btn.innerHTML = 'Message Sent! <i class="fa-solid fa-check" style="margin-left: 8px;"></i>';
                btn.style.background = '#10b981'; 
                contactForm.reset();
            } else {
                btn.innerHTML = 'Error. Try Again. <i class="fa-solid fa-xmark" style="margin-left: 8px;"></i>';
                btn.style.background = '#ef4444'; 
            }
        })
        .catch(() => {
            btn.innerHTML = 'Error. Try Again. <i class="fa-solid fa-xmark" style="margin-left: 8px;"></i>';
            btn.style.background = '#ef4444'; 
        })
        .finally(() => {
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = ''; 
                btn.style.pointerEvents = 'auto';
            }, 3000);
        });
    });
}
