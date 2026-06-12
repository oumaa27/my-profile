document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // THEME TOGGLE (DARK / LIGHT)
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check for saved theme preference, default to dark
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        
        // Update icon and save state
        if (isLight) {
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================================================
    // MOBILE NAVIGATION TOGGLE
    // ==========================================================================
    const mobileToggleBtn = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const mobileIcon = mobileToggleBtn.querySelector('i');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggleBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        
        // Toggle icon
        if (isActive) {
            mobileIcon.className = 'fa-solid fa-xmark';
        } else {
            mobileIcon.className = 'fa-solid fa-bars-staggered';
        }
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileIcon.className = 'fa-solid fa-bars-staggered';
        });
    });

    // ==========================================================================
    // SCROLL NAVBAR BACKGROUND CHANGE
    // ==========================================================================
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // INTERSECTION OBSERVER FOR ACTIVE NAV LINKS & SKILLS ANIMATION
    // ==========================================================================
    const sections = document.querySelectorAll('section');
    const skillBars = document.querySelectorAll('.skill-bar');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.6 // Trigger when 60% of the section is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Highlight corresponding nav link
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });

                // If entering skills section, animate progress bars
                if (sectionId === 'skills') {
                    skillBars.forEach(bar => {
                        const width = bar.style.getPropertyValue('--width');
                        bar.style.setProperty('--width', width);
                    });
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // ==========================================================================
    // CONTACT FORM SUBMISSION MOCK
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('name').value;
        const emailInput = document.getElementById('email').value;
        const messageInput = document.getElementById('message').value;

        // Simple validation check
        if (!nameInput || !emailInput || !messageInput) {
            alert('Please fill out all fields.');
            return;
        }

        // Mock success visual
        const submitBtn = contactForm.querySelector('.form-submit');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span>Sending...</span><i class="fa-solid fa-spinner fa-spin"></i>';

        setTimeout(() => {
            submitBtn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)'; // Green color
            submitBtn.innerHTML = '<span>Sent Successfully!</span><i class="fa-solid fa-circle-check"></i>';
            contactForm.reset();

            // Revert back after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.style.background = '';
                submitBtn.innerHTML = originalText;
            }, 3000);
        }, 1500);
    });
});
