/* ═══════════════════════════════════════════
   ARUN KUMAR — PORTFOLIO JAVASCRIPT
   Animations, tabs, filters, scroll effects
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Navbar scroll effect ──
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Scrolled state
        navbar.classList.toggle('scrolled', window.scrollY > 50);

        // Active nav link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').slice(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });

    // ── Smooth scroll for nav links ──
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            // Close mobile menu
            document.querySelector('.nav-links').classList.remove('open');
        });
    });

    // ── Mobile toggle ──
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinksList = document.querySelector('.nav-links');
    
    mobileToggle.addEventListener('click', () => {
        navLinksList.classList.toggle('open');
        // Animate hamburger to X
        mobileToggle.classList.toggle('active');
    });

    // ── Cursor glow effect ──
    const cursorGlow = document.getElementById('cursor-glow');
    if (window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // ── Scroll reveal animation ──
    const scrollRevealElements = document.querySelectorAll('.scroll-reveal, [data-scroll-reveal]');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // If it's a skill bar, animate it
                const skillBars = entry.target.querySelectorAll('.skill-bar-fill');
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, 200);
                });
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    scrollRevealElements.forEach(el => revealObserver.observe(el));

    // Also observe the skills-left for initial skill bar animation
    const skillsLeft = document.querySelector('.skills-left');
    if (skillsLeft) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateSkillBars();
                    skillsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        skillsObserver.observe(skillsLeft);
    }

    function animateSkillBars() {
        const activePanel = document.querySelector('.skill-panel.active');
        if (!activePanel) return;
        const bars = activePanel.querySelectorAll('.skill-bar-fill');
        bars.forEach((bar, i) => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, i * 100 + 200);
        });
    }

    // ── Skills tab switching ──
    const skillTabs = document.querySelectorAll('.skill-tab');
    const skillPanels = document.querySelectorAll('.skill-panel');

    skillTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');

            // Switch active tab
            skillTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Switch panel
            skillPanels.forEach(p => p.classList.remove('active'));
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // Reset & animate skill bars in new panel
                const bars = targetPanel.querySelectorAll('.skill-bar-fill');
                bars.forEach(bar => {
                    bar.style.width = '0%';
                });
                setTimeout(() => {
                    bars.forEach((bar, i) => {
                        const width = bar.getAttribute('data-width');
                        setTimeout(() => {
                            bar.style.width = width + '%';
                        }, i * 80);
                    });
                }, 100);
            }
        });
    });

    // ── Project filter ──
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            // Switch active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Filter cards
            projectCards.forEach((card, i) => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.classList.remove('hide');
                    card.classList.add('show');
                    card.style.animationDelay = (i * 0.05) + 's';
                } else {
                    card.classList.remove('show');
                    card.classList.add('hide');
                }
            });
        });
    });

    // ── Counter animation for stats ──
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                statNumbers.forEach(num => {
                    const text = num.textContent;
                    const hasPlus = text.includes('+');
                    const value = parseInt(text);
                    
                    if (!isNaN(value)) {
                        animateCounter(num, 0, value, 1200, hasPlus);
                    }
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const statsCard = document.querySelector('.stats-card');
    if (statsCard) {
        statsObserver.observe(statsCard);
    }

    function animateCounter(element, start, end, duration, hasPlus) {
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(start + (end - start) * eased);
            
            element.textContent = current + (hasPlus ? '+' : '');
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ── Smooth scroll for CTA buttons ──
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ── Parallax-like subtle effect on hero image ──
    const heroImageFrame = document.querySelector('.hero-image-frame');
    if (heroImageFrame && window.matchMedia('(hover: hover)').matches) {
        document.addEventListener('mousemove', (e) => {
            const rect = heroImageFrame.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const rotateX = ((e.clientY - centerY) / window.innerHeight) * 5;
            const rotateY = ((e.clientX - centerX) / window.innerWidth) * 5;
            
            heroImageFrame.style.transform = `perspective(1000px) rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
        });
    }

    // ── Project cards tilt effect on hover ──
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            this.style.transition = 'transform 0.1s ease';
        });

        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * 3;
            const rotateY = ((x - centerX) / centerX) * -3;
            
            this.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
        });

        card.addEventListener('mouseleave', function() {
            this.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
            this.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ── Timeline cards stagger animation ──
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = (index * 0.15) + 's';
    });

    // ── Initial skill bars animation ──
    // Trigger once page loads if skills section is visible
    setTimeout(() => {
        const activePanel = document.querySelector('.skill-panel.active');
        if (activePanel) {
            const bars = activePanel.querySelectorAll('.skill-bar-fill');
            const rect = activePanel.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                bars.forEach((bar, i) => {
                    const width = bar.getAttribute('data-width');
                    setTimeout(() => {
                        bar.style.width = width + '%';
                    }, i * 100 + 500);
                });
            }
        }
    }, 1000);

});
