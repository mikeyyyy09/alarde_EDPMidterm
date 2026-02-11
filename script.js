// ===== SIDEBAR NAVIGATION =====
        const hamburger = document.getElementById('hamburger');
        const sidebar = document.getElementById('sidebar');
        const sidebarClose = document.getElementById('sidebarClose');
        const overlay = document.getElementById('overlay');
        const sidebarLinks = document.querySelectorAll('.sidebar nav a');

        function openSidebar() {
            sidebar.classList.add('active');
            overlay.classList.add('active');
            hamburger.classList.add('active');
        }

        function closeSidebar() {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            hamburger.classList.remove('active');
        }

        // Click events
        hamburger.addEventListener('click', openSidebar);
        sidebarClose.addEventListener('click', closeSidebar);
        overlay.addEventListener('click', closeSidebar);

        // Sidebar link clicks
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                targetSection.scrollIntoView({ behavior: 'smooth' });
                closeSidebar();
            });
        });

        // ===== KEYBOARD EVENTS =====
        let currentSectionIndex = 0;
        const sections = ['hero', 'about', 'projects', 'video', 'skills', 'contact'];

        document.addEventListener('keydown', (e) => {
            // ESC to close sidebar
            if (e.key === 'Escape') {
                closeSidebar();
            }

            // Arrow keys for navigation
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
                e.preventDefault();
                currentSectionIndex = Math.min(currentSectionIndex + 1, sections.length - 1);
                document.getElementById(sections[currentSectionIndex]).scrollIntoView({ behavior: 'smooth' });
            }

            if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault();
                currentSectionIndex = Math.max(currentSectionIndex - 1, 0);
                document.getElementById(sections[currentSectionIndex]).scrollIntoView({ behavior: 'smooth' });
            }
        });

        // ===== SCROLL EVENTS - PARALLAX =====
        const heroBg = document.getElementById('heroBg');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            // Parallax effect on hero background
            if (heroBg) {
                heroBg.style.transform = `translateY(${scrolled * 0.5}px) scale(${1 + scrolled * 0.0005})`;
            }

            // Update current section indicator
            updateCurrentSection();
        });

        function updateCurrentSection() {
            const scrollPosition = window.scrollY + window.innerHeight / 2;
            
            sections.forEach((sectionId, index) => {
                const section = document.getElementById(sectionId);
                if (section) {
                    const sectionTop = section.offsetTop;
                    const sectionBottom = sectionTop + section.offsetHeight;
                    
                    if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                        currentSectionIndex = index;
                        document.getElementById('currentSection').textContent = 
                            `Section: ${sectionId.charAt(0).toUpperCase() + sectionId.slice(1)}`;
                    }
                }
            });
        }

        // ===== INTERSECTION OBSERVER - VIDEO =====
        const video = document.getElementById('featuredVideo');
        const playPauseBtn = document.getElementById('playPauseBtn');
        let isVideoPlaying = false;

        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    video.play();
                    isVideoPlaying = true;
                    playPauseBtn.textContent = '⏸';
                } else {
                    video.pause();
                    isVideoPlaying = false;
                    playPauseBtn.textContent = '▶';
                }
            });
        }, {
            threshold: 0.5
        });

        videoObserver.observe(video);

        // Video controls
        playPauseBtn.addEventListener('click', () => {
            if (isVideoPlaying) {
                video.pause();
                isVideoPlaying = false;
                playPauseBtn.textContent = '▶';
            } else {
                video.play();
                isVideoPlaying = true;
                playPauseBtn.textContent = '⏸';
            }
        });

        // ===== MOUSE EVENTS - HOVER EFFECTS =====
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.boxShadow = '0 20px 40px rgba(0, 255, 136, 0.3)';
            });

            card.addEventListener('mouseleave', function() {
                this.style.boxShadow = 'none';
            });
        });

        // ===== THEME TOGGLE =====
        const themeToggle = document.getElementById('themeToggle');
        let isDarkTheme = true;

        themeToggle.addEventListener('click', () => {
            isDarkTheme = !isDarkTheme;
            document.body.setAttribute('data-theme', isDarkTheme ? 'dark' : 'light');
            themeToggle.textContent = isDarkTheme ? '🌙' : '☀️';
        });

        // ===== CLICK EVENTS - SMOOTH NAVIGATION =====
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });

        // Initialize current section on load
        updateCurrentSection();

        // ===== RESPONSIVE SIDEBAR =====
        function checkScreenSize() {
            if (window.innerWidth <= 768) {
                closeSidebar();
            }
        }

        window.addEventListener('resize', checkScreenSize);