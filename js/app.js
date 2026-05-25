/* ==========================================================================
   VEERARAGAVAN SS PORTFOLIO - CORE INTERACTIVE ENGINE (JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
       1. Custom Cursor Follower
       -------------------------------------------------------------------------- */
    const cursorFollower = document.getElementById('cursor-follower');
    const cursorDot = document.getElementById('cursor-dot');
    
    let mouseX = 0, mouseY = 0; // Actual mouse position
    let followerX = 0, followerY = 0; // Follower smooth position
    
    // Track Mouse Move
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Show cursor elements once active
        if (!document.body.classList.contains('cursor-active')) {
            document.body.classList.add('cursor-active');
        }
        
        // Instant position for dot
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
    });
    
    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-active');
    });
    
    // Smooth Follower Animation Loop (Lerp interpolation)
    function animateCursor() {
        const dx = mouseX - followerX;
        const dy = mouseY - followerY;
        
        followerX += dx * 0.15; // Smooth interpolation speed
        followerY += dy * 0.15;
        
        if (cursorFollower) {
            cursorFollower.style.left = `${followerX}px`;
            cursorFollower.style.top = `${followerY}px`;
        }
        
        requestAnimationFrame(animateCursor);
    }
    animateCursor();
    
    // Add hover effects for interactive components
    const interactiveElements = document.querySelectorAll('a, button, input, textarea, .filter-btn, .tab-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });


    /* --------------------------------------------------------------------------
       2. Theme Switcher (Dark/Light System)
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const htmlElement = document.documentElement;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme ? savedTheme : (systemPrefersDark ? 'dark' : 'light');
    htmlElement.setAttribute('data-theme', initialTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    /* --------------------------------------------------------------------------
       3. Interactive Ambient Glow Blobs
       -------------------------------------------------------------------------- */
    const glow1 = document.getElementById('ambient-glow-1');
    const glow2 = document.getElementById('ambient-glow-2');
    
    document.addEventListener('mousemove', (e) => {
        const pctX = e.clientX / window.innerWidth - 0.5;
        const pctY = e.clientY / window.innerHeight - 0.5;
        
        if (glow1) {
            glow1.style.transform = `translate(${pctX * 60}px, ${pctY * 60}px)`;
        }
        if (glow2) {
            glow2.style.transform = `translate(${pctY * -50}px, ${pctX * -50}px)`;
        }
    });


    /* --------------------------------------------------------------------------
       4. Header Scrolled Navigation Styling
       -------------------------------------------------------------------------- */
    const header = document.getElementById('main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });


    /* --------------------------------------------------------------------------
       5. Mobile Drawer Navigation Menu
       -------------------------------------------------------------------------- */
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    
    function toggleMobileMenu() {
        const isOpen = mobileDrawer.classList.contains('open');
        if (isOpen) {
            mobileDrawer.classList.remove('open');
            mobileToggle.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        } else {
            mobileDrawer.classList.add('open');
            mobileToggle.classList.add('open');
            mobileToggle.setAttribute('aria-expanded', 'true');
            document.body.style.overflow = 'hidden'; // Lock background scrolling
        }
    }
    
    mobileToggle.addEventListener('click', toggleMobileMenu);
    
    // Close mobile menu on clicking any navigation drawer links
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileDrawer.classList.remove('open');
            mobileToggle.classList.remove('open');
            mobileToggle.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        });
    });


    /* --------------------------------------------------------------------------
       6. Word-Typewriter Subheading Effect
       -------------------------------------------------------------------------- */
    const typewriterSpan = document.getElementById('typewriter');
    const words = [
        'Mobile App Developer.',
        'Web App Developer.',
        'Software Tester.',
        'Flutter Specialist.'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;
    
    function handleTypewriter() {
        if (!typewriterSpan) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            // Remove letters
            typewriterSpan.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            // Add letters
            typewriterSpan.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }
        
        // Typing finished a word
        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at full word
        } 
        // Deleting finished a word
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before writing next
        }
        
        setTimeout(handleTypewriter, typingSpeed);
    }
    
    // Initiate Typewriter Effect
    setTimeout(handleTypewriter, 1000);


    /* --------------------------------------------------------------------------
       7. About Profile - Section Content Tabs
       -------------------------------------------------------------------------- */
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active classes
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Apply active classes
            btn.classList.add('active');
            const activePane = document.getElementById(targetTab);
            if (activePane) {
                activePane.classList.add('active');
            }
        });
    });


    /* --------------------------------------------------------------------------
       8. Technical Skills - Animated Progress Meters
       -------------------------------------------------------------------------- */
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar');
    
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBars.forEach(bar => {
                    const targetProgress = bar.getAttribute('data-progress');
                    bar.style.width = targetProgress;
                });
                // Once triggered, stop observing skills to maintain progress bar fill
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    if (skillsSection) {
        skillObserver.observe(skillsSection);
    }


    /* --------------------------------------------------------------------------
       9. Dynamic Projects Case Studies Filter
       -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filterValue = btn.getAttribute('data-filter');
            
            // Set active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Fade-out animation start
                card.style.opacity = '0';
                card.style.transform = 'translateY(15px)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = 'flex';
                        // Trigger flow display and trigger transition animation
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.display = 'none';
                    }
                }, 300); // Syncs with css fading transition duration
            });
        });
    });


    /* --------------------------------------------------------------------------
       10. Stats Count-Up Animation
       -------------------------------------------------------------------------- */
    const statsSection = document.getElementById('stats');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsTriggered = false;
    
    function animateStats() {
        statNumbers.forEach(stat => {
            const rawTarget = stat.getAttribute('data-target');
            const target = parseFloat(rawTarget);
            const isDecimal = rawTarget.includes('.');
            let count = 0;
            const duration = 2000; // Animation total milliseconds
            const increment = target / (duration / 16); // Target iterations based on roughly 60fps (16ms)
            
            const counterInterval = setInterval(() => {
                count += increment;
                if (count >= target) {
                    clearInterval(counterInterval);
                    // Match final suffix representation
                    if (target === 1.5) stat.textContent = '1.5';
                    else if (target === 3) stat.textContent = '3';
                    else if (target === 15) stat.textContent = '15+';
                    else if (target === 99) stat.textContent = '99%';
                } else {
                    if (isDecimal) {
                        stat.textContent = count.toFixed(1);
                    } else {
                        const rounded = Math.floor(count);
                        if (target === 3) stat.textContent = rounded;
                        else if (target === 15) stat.textContent = rounded + '+';
                        else if (target === 99) stat.textContent = rounded + '%';
                    }
                }
            }, 16);
        });
    }
    
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsTriggered) {
                statsTriggered = true;
                animateStats();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    /* --------------------------------------------------------------------------
       11. Scroll Entrance Reveal Animations (Intersection Observer)
       -------------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                // Opt out of repeating transitions once shown
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
    
    revealElements.forEach(el => revealObserver.observe(el));


    /* --------------------------------------------------------------------------
       12. Contact Form Dynamic Validation & Processing
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatusOverlay = document.getElementById('form-status-overlay');
    const closeStatusBtn = document.getElementById('btn-close-status');
    
    const fields = {
        name: {
            input: document.getElementById('contact-name'),
            error: document.getElementById('name-error'),
            validate: (val) => val.trim().length > 1
        },
        email: {
            input: document.getElementById('contact-email'),
            error: document.getElementById('email-error'),
            validate: (val) => {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return emailRegex.test(val);
            }
        },
        subject: {
            input: document.getElementById('contact-subject'),
            error: document.getElementById('subject-error'),
            validate: (val) => val.trim().length > 2
        },
        message: {
            input: document.getElementById('contact-message'),
            error: document.getElementById('message-error'),
            validate: (val) => val.trim().length > 8
        }
    };
    
    // Live validation cleanups on input typing
    Object.keys(fields).forEach(key => {
        const field = fields[key];
        field.input.addEventListener('input', () => {
            if (field.input.classList.contains('invalid')) {
                const isValid = field.validate(field.input.value);
                if (isValid) {
                    field.input.classList.remove('invalid');
                }
            }
        });
    });
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isFormValid = true;
        
        // Execute audits across all key areas
        Object.keys(fields).forEach(key => {
            const field = fields[key];
            const isValid = field.validate(field.input.value);
            
            if (!isValid) {
                field.input.classList.add('invalid');
                isFormValid = false;
            } else {
                field.input.classList.remove('invalid');
            }
        });
        
        // Submit successfully
        if (isFormValid) {
            // Highlight submit trigger transmission state
            const submitBtn = document.getElementById('contact-submit');
            const submitBtnText = submitBtn.querySelector('span');
            submitBtn.style.pointerEvents = 'none';
            submitBtnText.textContent = 'Transmitting...';
            
            setTimeout(() => {
                // Clear submission loading layout
                submitBtn.style.pointerEvents = '';
                submitBtnText.textContent = 'Transmit Message';
                
                // Open status pane
                formStatusOverlay.classList.add('active');
                contactForm.reset();
            }, 1200);
        }
    });
    
    // Close successful status overlays
    closeStatusBtn.addEventListener('click', () => {
        formStatusOverlay.classList.remove('active');
    });


    /* --------------------------------------------------------------------------
       13. Back to Top Navigation Controller
       -------------------------------------------------------------------------- */
    const scrollTopBtn = document.getElementById('scroll-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

});
