/* ============================================
   MAIN JS — GlobalLogistics
   RTL Toggle, Mobile Menu, Dropdowns
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    const html = document.documentElement;

    // ---- Theme Toggle (Dark/Light) ----
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('gl-theme') || 'light';
    html.setAttribute('data-theme', savedTheme);

    if (themeToggle) {
        // Update icon based on theme
        const updateThemeIcon = (theme) => {
            const icon = themeToggle.querySelector('ion-icon');
            if (icon) {
                icon.setAttribute('name', theme === 'dark' ? 'sunny-outline' : 'moon-outline');
            }

            // Update Charts if they exist
            if (typeof Chart !== 'undefined') {
                const isDark = theme === 'dark';
                Chart.defaults.color = isDark ? '#94a3b8' : '#64748b';
                
                // Update all existing charts
                Object.values(Chart.instances).forEach(chart => {
                    if (chart.options.scales) {
                        Object.values(chart.options.scales).forEach(scale => {
                            if (scale.grid) {
                                scale.grid.color = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)';
                            }
                        });
                    }
                    chart.update();
                });
            }
        };
        updateThemeIcon(savedTheme);

        themeToggle.addEventListener('click', () => {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('gl-theme', newTheme);
            updateThemeIcon(newTheme);
        });
    }

    // ---- RTL / LTR Toggle ----
    const rtlToggles = document.querySelectorAll('.rtl-toggle, #rtl-toggle');
    const savedDir = localStorage.getItem('gl-dir') || 'ltr';
    html.setAttribute('dir', savedDir);
    html.setAttribute('lang', savedDir === 'rtl' ? 'ar' : 'en');

    // ---- Active Link Highlighting ----
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-desktop a, .mobile-menu a').forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
            
            // Mark desktop parent dropdown as active
            const desktopDropdown = link.closest('.dropdown');
            if (desktopDropdown) {
                const toggle = desktopDropdown.querySelector('.dropdown-toggle');
                if (toggle) toggle.classList.add('active');
            }
            
            // Mark mobile parent dropdown as active
            const mobileDropdown = link.closest('.mobile-dropdown-content');
            if (mobileDropdown) {
                const toggle = document.querySelector(`.mobile-dropdown-toggle[data-target="${mobileDropdown.id}"]`);
                if (toggle) toggle.classList.add('active');
            }
        }
    });

    rtlToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const current = html.getAttribute('dir');
            const next = current === 'ltr' ? 'rtl' : 'ltr';
            html.setAttribute('dir', next);
            html.setAttribute('lang', next === 'rtl' ? 'ar' : 'en');
            localStorage.setItem('gl-dir', next);
        });
    });

    // ---- Mobile Menu ----
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.contains('active');
            mobileMenu.classList.toggle('active');
            menuBtn.setAttribute('aria-expanded', !isOpen);
            document.body.style.overflow = !isOpen ? 'hidden' : '';
        });
    }

    // ---- Desktop Dropdowns ----
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const parent = toggle.closest('.dropdown');
            const isOpen = parent.classList.contains('open');

            // Close all other dropdowns
            document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));

            if (!isOpen) {
                parent.classList.add('open');
            }
        });
    });

    // Close dropdowns on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    });

    // ---- Mobile Dropdowns ----
    document.querySelectorAll('.mobile-dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', () => {
            const target = document.getElementById(toggle.dataset.target);
            if (target) {
                target.classList.toggle('open');
            }
        });
    });

    // ---- Dashboard Sidebar Toggle ----
    const sidebarToggle = document.getElementById('sidebar-toggle');
    const dashSidebar = document.getElementById('dash-sidebar');

    if (sidebarToggle && dashSidebar) {
        sidebarToggle.addEventListener('click', () => {
            dashSidebar.classList.toggle('collapsed');
        });
    }

    // ---- Reviews Carousel ----
    const reviewsCarousel = document.getElementById('reviews-carousel');
    const prevBtn = document.getElementById('review-prev');
    const nextBtn = document.getElementById('review-next');

    if (reviewsCarousel && prevBtn && nextBtn) {
        const reviewCards = Array.from(reviewsCarousel.querySelectorAll('.testimonial-card'));
        const itemsPerPage = 3;
        let currentPage = 0;
        const totalPages = Math.ceil(reviewCards.length / itemsPerPage);

        const updateCarousel = () => {
            // Hide all
            reviewCards.forEach(card => card.style.display = 'none');
            // Show for current page
            const start = currentPage * itemsPerPage;
            const end = start + itemsPerPage;
            for (let i = start; i < end && i < reviewCards.length; i++) {
                reviewCards[i].style.display = 'block';
            }

            // Update button states
            prevBtn.disabled = currentPage === 0;
            prevBtn.style.opacity = currentPage === 0 ? '0.5' : '1';
            prevBtn.style.cursor = currentPage === 0 ? 'not-allowed' : 'pointer';
            
            nextBtn.disabled = currentPage >= totalPages - 1;
            nextBtn.style.opacity = currentPage >= totalPages - 1 ? '0.5' : '1';
            nextBtn.style.cursor = currentPage >= totalPages - 1 ? 'not-allowed' : 'pointer';
        };

        // Initialize display
        if (reviewCards.length > 0) {
            updateCarousel();
        }

        prevBtn.addEventListener('click', () => {
            if (currentPage > 0) {
                currentPage--;
                updateCarousel();
            }
        });

        nextBtn.addEventListener('click', () => {
            if (currentPage < totalPages - 1) {
                currentPage++;
                updateCarousel();
            }
        });
    }
});
