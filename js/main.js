/**
 * Main JavaScript
 * Gerencia interatividades gerais: menu mobile, filtros, smooth scroll, etc.
 */

const App = (() => {
    // ========================================
    // Mobile Menu Toggle
    // ========================================
    const setupMobileMenu = () => {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');

        if (!hamburger || !navMenu) return;

        // Toggle menu
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fecha menu ao clicar em um link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Fecha menu ao clicar fora
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-container')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    };

    // ========================================
    // Tech Stack Filters
    // ========================================
    const setupTechFilters = () => {
        const filterBtns = document.querySelectorAll('.filter-btn');
        const techItems = document.querySelectorAll('.tech-item');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Atualiza botão ativo
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filtra items
                techItems.forEach(item => {
                    const category = item.dataset.category;
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        // Trigger animation
                        item.style.animation = 'none';
                        setTimeout(() => {
                            item.style.animation = '';
                        }, 10);
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    };

    // ========================================
    // Smooth Scroll
    // ========================================
    const setupSmoothScroll = () => {
        const links = document.querySelectorAll('a[href^="#"]');

        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Ignora links vazios
                if (href === '#') {
                    e.preventDefault();
                    return;
                }

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    
                    // Offset para navbar sticky
                    const navHeight = document.querySelector('.navbar').offsetHeight;
                    const targetPosition = target.offsetTop - navHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    };

    // ========================================
    // Dynamic Year
    // ========================================
    const setupDynamicYear = () => {
        const yearElement = document.getElementById('year');
        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }
    };

    // ========================================
    // Navbar Scroll Effect
    // ========================================
    const setupNavbarScrollEffect = () => {
        const navbar = document.querySelector('.navbar');
        let lastScrollTop = 0;

        window.addEventListener('scroll', () => {
            const currentScroll = window.scrollY;

            if (currentScroll > 50) {
                navbar.style.boxShadow = 'var(--shadow-md)';
            } else {
                navbar.style.boxShadow = 'var(--shadow-sm)';
            }

            lastScrollTop = currentScroll;
        });
    };

    // ========================================
    // Intersection Observer para Animations
    // ========================================
    const setupIntersectionObserver = () => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        }, observerOptions);

        // Observe cards
        document.querySelectorAll('.experience-card, .project-card, .skill-item').forEach(el => {
            observer.observe(el);
        });
    };

    // ========================================
    // Active Navigation Link
    // ========================================
    const setupActiveNavLink = () => {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const updateActiveLink = () => {
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    const activeLink = document.querySelector(`.nav-link[href="#${section.id}"]`);
                    if (activeLink) activeLink.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', updateActiveLink);
        window.addEventListener('load', updateActiveLink);
    };

    // ========================================
    // Initialize All
    // ========================================
    const init = () => {
        setupMobileMenu();
        setupTechFilters();
        setupSmoothScroll();
        setupDynamicYear();
        setupNavbarScrollEffect();
        setupIntersectionObserver();
        setupActiveNavLink();

        console.log('✅ Portfolio initialized successfully!');
    };

    return {
        init
    };
})();

// Inicializa quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', App.init);

// Fallback para quando scripts carregam depois
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    App.init();
}
