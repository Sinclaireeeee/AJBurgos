/* --- VARIABLES & RESET --- */
:root {
    --bg-color: #0b1120; 
    --text-color: #f8fafc; 
    --text-muted: #94a3b8; 
    --primary-color: #3b82f6; 
    --secondary-color: #6366f1; 
    --card-bg: #1e293b; 
    --nav-bg: rgba(11, 17, 32, 0.5); 
    --nav-height: 95px;
}

body.light-mode {
    --bg-color: #f1f5f9; 
    --text-color: #0f172a; 
    --text-muted: #64748b; 
    --card-bg: #ffffff;
    --nav-bg: rgba(241, 245, 249, 0.5);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Poppins', sans-serif;
    text-decoration: none;
    list-style: none;
}

html {
    scroll-behavior: smooth;
    scroll-snap-type: y proximity;
    scroll-padding-top: var(--nav-height);
    scrollbar-width: thin;
    scrollbar-color: var(--primary-color) var(--bg-color);
    overflow-x: clip;               /* ← NEW: prevents horizontal page swipe */
}

::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: var(--bg-color); }
::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary-color), var(--secondary-color));
    border-radius: 10px; 
}
::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, var(--secondary-color), var(--primary-color));
}

header[id], section[id] {
    scroll-snap-align: start; 
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    overflow-x: hidden;
    transition: background-color 0.4s ease, color 0.4s ease;
    overflow-x: clip;               /* ← NEW: reinforces the html-level rule on mobile */
}

.gradient-text {
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    -webkit-background-clip: text;
    background-clip: text; 
    -webkit-text-fill-color: transparent;
}

/* --- NAVBAR --- */
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 8%; 
    position: sticky;
    top: 0;
    height: var(--nav-height); 
    background-color: transparent; 
    z-index: 100;
    transition: all 0.4s ease;
    border-bottom: 1px solid transparent;
}

.navbar.scrolled {
    background-color: var(--nav-bg);
    backdrop-filter: blur(15px); 
    -webkit-backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(59, 130, 246, 0.15); 
}

body.light-mode .navbar.scrolled {
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05), 0 0 20px rgba(59, 130, 246, 0.15);
}

.logo { display: flex; align-items: center; }
.logo-img { 
    height: 70px; 
    width: auto; 
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1); 
}
.logo-img:hover { transform: scale(1.05); }

.nav-links { display: flex; gap: 30px; }

.nav-links a {
    color: var(--text-color);
    font-weight: 500;
    position: relative;
    transition: color 0.45s cubic-bezier(0.22, 1, 0.36, 1),
                text-shadow 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.nav-links a::after {
    content: '';
    position: absolute;
    width: 0%;
    height: 2px;
    bottom: -5px;
    left: 0;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
    border-radius: 2px;
}

.nav-links a:hover,
.nav-links a.active { color: var(--primary-color); }

.nav-links a.active {
    text-shadow: 0 0 18px rgba(59, 130, 246, 0.55),
                 0 0 6px rgba(99, 102, 241, 0.4);
}

.nav-links a:hover::after, 
.nav-links a.active::after { width: 100%; }

/* --- NAV ACTIONS & HAMBURGER --- */
.nav-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.btn-nav {
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    color: #ffffff; 
    padding: 10px 20px;
    border-radius: 25px;
    font-weight: 600;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
    border: none;
    cursor: pointer;
    font-size: 1.1rem;
}

.btn-nav:hover {
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(59, 130, 246, 0.5);
}

.hamburger {
    display: none;
    width: 44px;
    height: 44px;
    padding: 0;
    background: transparent;
    color: var(--text-color);
    border: 2px solid transparent;
    border-radius: 10px;
    cursor: pointer;
    font-size: 1.2rem;
    align-items: center;
    justify-content: center;
    transition: background 0.3s ease, border-color 0.3s ease, color 0.3s ease;
}

.hamburger:hover {
    background: rgba(59, 130, 246, 0.1);
    color: var(--primary-color);
}

.hamburger.active {
    background: rgba(59, 130, 246, 0.15);
    color: var(--primary-color);
    border-color: var(--primary-color);
}

body.menu-open {
    overflow: hidden;
}

body.menu-open .navbar {
    background-color: var(--nav-bg);
    backdrop-filter: blur(15px);
    -webkit-backdrop-filter: blur(15px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
}

body.light-mode.menu-open .navbar {
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
}

/* --- HERO SECTION --- */
.hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: calc(100vh - var(--nav-height)); 
    padding: 0 8%;
}

.hero-content { max-width: 50%; }
.hero-content h1 { font-size: clamp(2rem, 6vw, 4rem); font-weight: 700; margin-bottom: 10px; }
.hero-content h2 { font-size: clamp(1.2rem, 4vw, 2.5rem); font-weight: 600; margin-bottom: 20px; }

.placeholder-text {
    color: var(--text-muted);
    font-size: 1rem;
    line-height: 1.6;
    margin-bottom: 20px;
}

.social-icons { display: flex; gap: 15px; margin-bottom: 20px; flex-wrap: wrap; }

.social-icons a {
    display: flex; align-items: center; justify-content: center;
    width: 45px; height: 45px;
    border: 2px solid var(--primary-color);
    border-radius: 50%;
    color: var(--primary-color);
    font-size: 1.2rem;
    transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

.social-icons a:hover {
    background-color: var(--primary-color);
    color: #ffffff;
    box-shadow: 0 0 15px rgba(59, 130, 246, 0.6);
    transform: translateY(-3px);
}

.btn-primary {
    display: inline-block;
    background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
    color: #ffffff;
    padding: 12px 30px;
    border-radius: 25px;
    font-weight: 600;
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.4s ease;
}

.btn-primary:hover {
    transform: scale(1.05) translateY(-2px);
    box-shadow: 0 10px 20px rgba(59, 130, 246, 0.4);
}

.hero-image { display: flex; justify-content: center; align-items: center; }

.glow-circle {
    width: clamp(200px, 60vw, 380px);
    height: clamp(200px, 60vw, 380px);
    border-radius: 50%;
    background: radial-gradient(circle, rgba(59,130,246,0.8) 0%, rgba(99,102,241,0.8) 100%);
    box-shadow: 0 0 30px rgba(59, 130, 246, 0.15); 
    display: flex; justify-content: center; align-items: center;
    transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.glow-circle:hover {
    transform: scale(1.05);
    box-shadow: 0 0 45px rgba(59, 130, 246, 0.3); 
}

.profile-pic {
    width: clamp(180px, 55vw, 360px);
    height: clamp(180px, 55vw, 360px);
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--bg-color);
    transition: border 0.3s ease;
}

/* --- ABOUT SECTION --- */
.about {
    display: flex;
    align-items: center; 
    justify-content: space-between; 
    min-height: calc(100vh - var(--nav-height)); 
    padding: 0 8%; 
    gap: 80px; 
}

.about-image { flex: 1; display: flex; justify-content: center; }
.about-image .glow-circle { 
    width: clamp(180px, 45vw, 280px); 
    height: clamp(180px, 45vw, 280px); 
}

.about-pic {
    width: clamp(160px, 40vw, 260px);
    height: clamp(160px, 40vw, 260px);
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid var(--bg-color);
    transition: border 0.3s ease;
    background-color: var(--card-bg); 
}

.about-content { flex: 1; max-width: 55%; }
.about-content h2 { font-size: clamp(1.8rem, 5vw, 3rem); font-weight: 700; margin-bottom: 20px; }

/* --- SKILLS SECTION --- */
.skills {
    min-height: calc(100vh - var(--nav-height)); 
    padding: 0 5%; 
    display: flex; flex-direction: column; justify-content: center; align-items: center;
}

.section-title { 
    font-size: clamp(1.8rem, 4vw, 2.5rem); 
    font-weight: 700; 
    margin-bottom: 30px; 
    text-align: center; 
}

.skills-wrapper {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px; 
    width: 100%;
    max-width: 1200px; 
    align-items: stretch; 
}

.skill-column {
    background-color: var(--card-bg);
    border-radius: 12px; 
    padding: 20px; 
    display: flex; flex-direction: column;
    border: 1px solid rgba(255, 255, 255, 0.03);
    transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), 
                box-shadow 0.4s ease, 
                border-color 0.4s ease;
    height: 100%;
}

.skill-column:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.15);
    border-color: rgba(59, 130, 246, 0.4); 
}

.card-header {
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 15px; padding-bottom: 10px; 
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    min-height: 40px; 
}

.card-header i { font-size: 1.2rem; color: var(--primary-color); }
.card-header h3 { font-size: 1rem; font-weight: 600; white-space: nowrap; }

.skill-items-grid {
    display: grid; grid-template-columns: repeat(2, 1fr);
    gap: 15px 10px; 
    justify-items: center; align-content: start; flex-grow: 1;
}

.skill-item { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 5px; }

.skill-item i {
    font-size: 1.8rem; color: var(--text-color);
    transition: color 0.35s ease, transform 0.35s ease;
}

.skill-column:hover .skill-item i {
    color: var(--primary-color); transform: scale(1.1) translateY(-2px);
}

.skill-item span { font-size: 0.75rem; font-weight: 500; color: var(--text-muted); }

/* --- PROJECTS SECTION --- */
.projects {
    min-height: calc(100vh - var(--nav-height));
    padding: 0; 
    display: flex;
    flex-direction: column;
    justify-content: center; 
    align-items: center;
    overflow: hidden; 
}

.projects .section-title { margin-bottom: 20px; }

.projects-carousel-container {
    position: relative;
    width: 100%;
    max-width: 1000px; 
    display: flex;
    align-items: center;
}

.projects-wrapper {
    display: flex;
    overflow-x: auto;
    scroll-snap-type: x mandatory; 
    gap: 30px;
    padding: 20px 0; 
    width: 100%;
    scrollbar-width: none; 
    scroll-behavior: smooth;
    overscroll-behavior-x: contain;  /* ← NEW: stops carousel swipe from chaining to page */
}

.projects-wrapper::-webkit-scrollbar { display: none; }

.project-card {
    flex: 0 0 100%; 
    height: 380px; 
    scroll-snap-align: center; 
    background-color: var(--card-bg);
    border-radius: 15px;
    overflow: hidden; 
    border: 1px solid rgba(255, 255, 255, 0.03);
    transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), 
                box-shadow 0.4s ease, 
                border-color 0.4s ease;
    display: flex;
    flex-direction: row; 
}

.project-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4), 0 0 20px rgba(59, 130, 246, 0.15);
    border-color: rgba(59, 130, 246, 0.4);
}

.outer-nav-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(11, 17, 32, 0.8);
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.1);
    width: 50px;
    height: 50px;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    z-index: 10;
    transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.3s ease;
    backdrop-filter: blur(5px);
}

.outer-nav-btn:hover {
    background: var(--primary-color);
    border-color: var(--primary-color);
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 0 20px rgba(59, 130, 246, 0.5);
}

.prev-project-btn { left: -60px; }
.next-project-btn { right: -60px; }

.project-carousel {
    position: relative;
    width: 50%; 
    height: 100%; 
    overflow: hidden;
    background-color: #0f172a; 
}

.carousel-track { display: flex; height: 100%; }

.slide {
    min-width: 100%; height: 100%;
    object-fit: cover; 
    display: none; 
    cursor: pointer; 
}

.slide.active { display: block; }

.carousel-btn {
    position: absolute; top: 50%; transform: translateY(-50%);
    background: rgba(11, 17, 32, 0.7);
    color: white; border: none;
    width: 35px; height: 35px; border-radius: 50%;
    cursor: pointer; display: none; align-items: center; justify-content: center;
    transition: background 0.3s; z-index: 2;
}

.project-carousel:hover .carousel-btn { display: flex; }
.carousel-btn:hover { background: var(--primary-color); }
.prev-btn { left: 10px; }
.next-btn { right: 10px; }

@media (hover: none) {
    .project-carousel .carousel-btn { 
        display: flex; 
        background: rgba(11, 17, 32, 0.75);
        width: 40px;
        height: 40px;
        font-size: 1rem;
    }
}

.project-info { 
    width: 50%; 
    padding: 30px; 
    display: flex; 
    flex-direction: column; 
    justify-content: flex-start; 
    overflow-y: auto; 
}

.project-info::-webkit-scrollbar { width: 6px; }
.project-info::-webkit-scrollbar-track { background: transparent; }
.project-info::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
.project-info::-webkit-scrollbar-thumb:hover { background: rgba(255, 255, 255, 0.4); }

.project-info h3 { font-size: clamp(1.1rem, 2vw, 1.4rem); margin-bottom: 15px; color: var(--text-color); flex-shrink: 0; }
.project-info p { color: var(--text-muted); font-size: 0.95rem; line-height: 1.6; margin-bottom: 20px; flex-shrink: 0; }

.project-tags { display: flex; flex-wrap: wrap; gap: 10px; flex-shrink: 0; }

.project-tags span {
    background: rgba(59, 130, 246, 0.1);
    color: var(--primary-color);
    padding: 6px 15px; 
    border-radius: 15px;
    font-size: 0.8rem; 
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px; 
}

.project-tags span i { font-size: 0.9rem; }

/* --- PROJECTS PAGINATION DOTS (mobile only) --- */
.projects-dots {
    display: none;
    gap: 10px;
    margin-top: 20px;
}

.projects-dot {
    width: 10px;
    height: 10px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: rgba(148, 163, 184, 0.35);
    cursor: pointer;
    transition: background 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease;
}

.projects-dot.active {
    background: var(--primary-color);
    transform: scale(1.3);
    box-shadow: 0 0 10px rgba(59, 130, 246, 0.6);
}

/* --- CONTACT SECTION --- */
.contact {
    min-height: calc(100vh - var(--nav-height));
    padding: 0 8%;
    display: flex;
    flex-direction: column;
    justify-content: center; 
    align-items: center;     
}

.contact-wrapper {
    width: 100%;
    max-width: 900px; 
    background-color: var(--card-bg);
    border-radius: 20px;
    padding: 40px;
    border: 1px solid rgba(255, 255, 255, 0.05);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

.contact-form {
    display: flex;
    gap: 25px;
    width: 100%;
}

.contact-left {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.contact-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.contact-form input,
.contact-form textarea {
    width: 100%;
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    padding: 15px;
    color: var(--text-color);
    font-size: 0.95rem;
    font-family: 'Poppins', sans-serif;
    transition: all 0.35s ease;
    outline: none;
}

body.light-mode .contact-form input,
body.light-mode .contact-form textarea {
    border: 1px solid rgba(0, 0, 0, 0.1);
}

.contact-form input:focus,
.contact-form textarea:focus {
    border-color: var(--primary-color);
    box-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
}

.contact-form textarea {
    height: 100%; 
    resize: none; 
    min-height: 150px;
}

.submit-btn {
    border: none;
    cursor: pointer;
    font-size: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 15px 30px;
    transition: all 0.4s cubic-bezier(0.22, 1, 0.36, 1);
}

/* --- FOOTER --- */
.footer {
    scroll-snap-align: end;
    padding: 60px 8% 30px 8%;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.footer-content {
    max-width: 800px;
    width: 100%;
}

.footer-text {
    color: var(--text-color);
    font-size: 1.1rem;
    line-height: 1.8;
    margin-bottom: 40px;
    font-weight: 500;
}

.footer-bottom {
    display: flex;
    justify-content: center;
    align-items: center;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-top: 20px;
    width: 100%;
}

body.light-mode .footer-bottom {
    border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.copyright {
    color: var(--text-muted);
    font-size: 0.9rem;
    letter-spacing: 0.5px;
}

/* --- LIGHTBOX STYLES --- */
.lightbox {
    display: none; 
    position: fixed;
    z-index: 9999;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.9);
    backdrop-filter: blur(8px); 
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.4s ease;
}

.lightbox.show { display: flex; opacity: 1; }

.lightbox-content {
    max-width: 90%;
    max-height: 90vh;
    border-radius: 10px;
    box-shadow: 0 0 50px rgba(59, 130, 246, 0.4);
    transform: scale(0.85);
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    object-fit: contain; 
}

.lightbox.show .lightbox-content { transform: scale(1); }

.close-lightbox {
    position: absolute;
    top: 20px;
    right: 40px;
    color: white;
    font-size: 50px;
    font-weight: bold;
    cursor: pointer;
    transition: color 0.3s, transform 0.3s;
    user-select: none;
    z-index: 10000;
}

.close-lightbox:hover { color: var(--primary-color); transform: scale(1.1); }

.lightbox-btn {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background: rgba(255, 255, 255, 0.1);
    color: white;
    border: none;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    cursor: pointer;
    display: none; 
    align-items: center;
    justify-content: center;
    font-size: 1.8rem;
    transition: background 0.3s, transform 0.3s;
    z-index: 10000;
    backdrop-filter: blur(5px);
}

.lightbox-btn:hover { background: var(--primary-color); transform: translateY(-50%) scale(1.1); }
.prev-lightbox-btn { left: 30px; }
.next-lightbox-btn { right: 30px; }

/* --- REVEAL ANIMATIONS --- */
.reveal-item {
    opacity: 0; 
    transform: translateY(40px); 
    transition: opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1),
                transform 0.9s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-item.active { 
    opacity: 1; 
    transform: translateY(0); 
}

.reveal-left {
    opacity: 0;
    transform: translateX(-60px); 
    transition: opacity 1s cubic-bezier(0.22, 1, 0.36, 1),
                transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-left.active {
    opacity: 1;
    transform: translateX(0);
}

.reveal-right {
    opacity: 0;
    transform: translateX(60px); 
    transition: opacity 1s cubic-bezier(0.22, 1, 0.36, 1),
                transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-right.active {
    opacity: 1;
    transform: translateX(0);
}

.reveal-horizontal {
    opacity: 0;
    transform: translateX(-60px); 
    transition: opacity 1s cubic-bezier(0.22, 1, 0.36, 1),
                transform 1s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal-horizontal.active {
    opacity: 1;
    transform: translateX(0);
}

.delay-1 { transition-delay: 0.2s; }
.delay-2 { transition-delay: 0.4s; }

@keyframes float {
    0% { transform: translateY(0px); }
    50% { transform: translateY(-15px); }
    100% { transform: translateY(0px); }
}

.float-anim { animation: float 5s ease-in-out infinite; }
.float-anim:hover { animation-play-state: paused; }

/* ============================================ */
/* --- RESPONSIVE: TABLET (≤ 1150px) --- */
/* ============================================ */
@media (max-width: 1150px) {
    .skills-wrapper { grid-template-columns: repeat(2, 1fr); }
    .outer-nav-btn { display: none; }
    .project-card { flex: 0 0 calc(100% - 40px); }
}

/* ============================================ */
/* --- RESPONSIVE: MOBILE (≤ 900px) --- */
/* ============================================ */
@media (max-width: 900px) {
    :root { --nav-height: 75px; }

    /* Disable scroll-snap on mobile (can be janky on short viewports) */
    html { scroll-snap-type: none; }
    header[id], section[id] { scroll-snap-align: none; }

    .navbar {
        padding: 10px 5%;
    }

    .logo-img { height: 55px; }

    .hamburger {
        display: flex;
    }

    /* Slide-in mobile menu */
    .nav-links {
        position: fixed;
        top: var(--nav-height);
        left: 0;
        width: 100%;
        height: calc(100vh - var(--nav-height));
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        gap: 0;
        padding: 30px 0;
        background-color: var(--bg-color);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        transform: translateX(100%);
        opacity: 0;
        visibility: hidden;
        transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
                    opacity 0.3s ease,
                    visibility 0.3s ease;
        z-index: 99;
    }

    body.light-mode .nav-links {
        border-top: 1px solid rgba(0, 0, 0, 0.05);
    }

    body.menu-open .nav-links {
        transform: translateX(0);
        opacity: 1;
        visibility: visible;
    }

    .nav-links li {
        width: 100%;
        text-align: center;
    }

    .nav-links a {
        display: block;
        width: 100%;
        padding: 18px 20px;
        font-size: 1.15rem;
        font-weight: 500;
    }

    .nav-links a::after {
        display: none;
    }

    .nav-links a.active {
        background: rgba(59, 130, 246, 0.1);
        border-left: 3px solid var(--primary-color);
    }

    /* Hero: image on top, text below, centered */
    .hero {
        flex-direction: column-reverse;
        justify-content: center;
        text-align: center;
        padding: 30px 5% 60px;
        gap: 30px;
        min-height: auto;
    }

    .hero-content { max-width: 100%; }
    .hero-content h1 { font-size: clamp(1.9rem, 8vw, 2.6rem); }
    .hero-content h2 { font-size: clamp(1.1rem, 5vw, 1.6rem); }
    .placeholder-text { font-size: 0.95rem; }

    .social-icons { justify-content: center; }
    .social-icons a { width: 42px; height: 42px; font-size: 1.1rem; }

    .hero-buttons { display: flex; justify-content: center; }

    /* About */
    .about {
        flex-direction: column;
        justify-content: center;
        text-align: center;
        padding: 40px 5% 60px;
        gap: 30px;
        min-height: auto;
    }

    .about-content { max-width: 100%; }
    .about-content h2 { font-size: clamp(1.7rem, 6vw, 2.2rem); }

    /* Section spacing */
    .section-title { font-size: clamp(1.7rem, 6vw, 2.1rem); margin-bottom: 25px; }

    /* Skills */
    .skills { min-height: auto; padding: 40px 5% 60px; }
    .skills-wrapper { grid-template-columns: 1fr; gap: 15px; }
    .card-header h3 { white-space: normal; font-size: 1rem; }

    /* Projects */
    .projects { min-height: auto; padding: 40px 0 60px; }

    .projects-carousel-container {
        max-width: 100%;
        padding: 0 5%;
    }

    .project-card {
        flex: 0 0 100%;
        flex-direction: column;
        height: auto;
        margin: 0;
    }

    .project-carousel {
        width: 100%;
        height: 220px;
    }

    .project-info {
        width: 100%;
        padding: 20px;
        overflow-y: visible;
    }

    .project-info h3 { font-size: 1.15rem; }
    .project-info p { font-size: 0.9rem; margin-bottom: 15px; }

    .project-tags span { font-size: 0.75rem; padding: 5px 12px; }

    /* Show pagination dots on mobile */
    .projects-dots { display: flex; }

    /* Contact */
    .contact { padding: 40px 5% 60px; min-height: auto; }
    .contact-wrapper { padding: 25px 20px; }
    .contact-form { flex-direction: column; gap: 15px; }
    .contact-form textarea { min-height: 120px; }
    .contact-form input,
    .contact-form textarea { padding: 13px; font-size: 0.95rem; }

    /* Lightbox */
    .close-lightbox { top: 10px; right: 20px; font-size: 40px; }
    .lightbox-btn { width: 42px; height: 42px; font-size: 1.2rem; }
    .prev-lightbox-btn { left: 10px; }
    .next-lightbox-btn { right: 10px; }

    /* Footer */
    .footer { padding: 40px 5% 25px; }
    .footer-text { font-size: 1rem; margin-bottom: 30px; }
}

/* ============================================ */
/* --- EXTRA SMALL PHONES (≤ 380px) --- */
/* ============================================ */
@media (max-width: 380px) {
    .hero-content h1 { font-size: 1.7rem; }
    .hero-content h2 { font-size: 1rem; }
    .about-content h2 { font-size: 1.5rem; }
    .section-title { font-size: 1.5rem; }

    .logo-img { height: 45px; }
    .navbar { padding: 8px 5%; }

    .glow-circle { width: 180px; height: 180px; }
    .profile-pic { width: 165px; height: 165px; }
    .about-image .glow-circle { width: 160px; height: 160px; }
    .about-pic { width: 145px; height: 145px; }

    .contact-wrapper { padding: 20px 15px; }
    .btn-primary { padding: 10px 22px; font-size: 0.9rem; }
}

/* Reduce motion for accessibility */
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
