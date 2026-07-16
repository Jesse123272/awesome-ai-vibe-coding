/* ================================
   BrightPath Academy - Main JavaScript
   ================================ */

// Page load performance
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Make all content visible immediately - no hiding animations
    document.querySelectorAll('.fade-in-up').forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
    });
    
    // ================================
    // Mobile Navigation Toggle
    // ================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = menuToggle.querySelectorAll('span');
            if (navMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translateY(8px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!event.target.closest('.navbar')) {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = '';
                spans[1].style.opacity = '1';
                spans[2].style.transform = '';
            });
        });
    }
    
    // ================================
    // Active Navigation Link Highlighting
    // ================================
    function setActiveNavLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            
            // Match current page
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (currentPage === '/' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNavLink();
    
    // ================================
    // Smooth Scroll for Anchor Links
    // ================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // ================================
    // Intersection Observer for Scroll Animations (Initial Setup)
    // ================================
    const scrollObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const scrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                scrollObserver.unobserve(entry.target);
            }
        });
    }, scrollObserverOptions);
    
    // Observe all elements with fade-in-up class (initial pass)
    const initialAnimatedElements = document.querySelectorAll('.fade-in-up');
    initialAnimatedElements.forEach(el => scrollObserver.observe(el));
    
    // ================================
    // Form Validation and Handling
    // ================================
    
    // Generic form validation function with enhanced feedback
    function validateForm(form) {
        let isValid = true;
        const formGroups = form.querySelectorAll('.form-group');
        
        formGroups.forEach(group => {
            const input = group.querySelector('.form-input, .form-textarea, .form-select');
            const errorElement = group.querySelector('.form-error');
            
            if (input) {
                // Clear previous error state
                group.classList.remove('error');
                
                // Check if field is required and empty
                if (input.hasAttribute('required') && !input.value.trim()) {
                    group.classList.add('error');
                    if (errorElement) {
                        errorElement.textContent = 'This field is required';
                    }
                    isValid = false;
                    
                    // Shake animation for error
                    input.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        input.style.animation = '';
                    }, 500);
                }
                
                // Email validation with detailed feedback
                if (input.type === 'email' && input.value.trim()) {
                    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailPattern.test(input.value.trim())) {
                        group.classList.add('error');
                        if (errorElement) {
                            errorElement.textContent = 'Please enter a valid email address (e.g., name@example.com)';
                        }
                        isValid = false;
                        
                        input.style.animation = 'shake 0.5s';
                        setTimeout(() => {
                            input.style.animation = '';
                        }, 500);
                    }
                }
                
                // Phone validation with detailed feedback
                if (input.type === 'tel' && input.value.trim()) {
                    const phonePattern = /^[0-9\s\-\+\(\)]+$/;
                    const cleanPhone = input.value.replace(/[\s\-\+\(\)]/g, '');
                    
                    if (!phonePattern.test(input.value.trim())) {
                        group.classList.add('error');
                        if (errorElement) {
                            errorElement.textContent = 'Please enter a valid phone number (digits only)';
                        }
                        isValid = false;
                    } else if (cleanPhone.length < 10) {
                        group.classList.add('error');
                        if (errorElement) {
                            errorElement.textContent = 'Phone number must be at least 10 digits';
                        }
                        isValid = false;
                    }
                    
                    if (!isValid) {
                        input.style.animation = 'shake 0.5s';
                        setTimeout(() => {
                            input.style.animation = '';
                        }, 500);
                    }
                }
                
                // Number validation for age
                if (input.type === 'number' && input.value) {
                    const age = parseInt(input.value);
                    const min = parseInt(input.getAttribute('min') || 0);
                    const max = parseInt(input.getAttribute('max') || 999);
                    
                    if (age < min || age > max) {
                        group.classList.add('error');
                        if (errorElement) {
                            errorElement.textContent = `Please enter a value between ${min} and ${max}`;
                        }
                        isValid = false;
                        
                        input.style.animation = 'shake 0.5s';
                        setTimeout(() => {
                            input.style.animation = '';
                        }, 500);
                    }
                }
            }
        });
        
        // Scroll to first error if validation fails
        if (!isValid) {
            const firstError = form.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
        
        return isValid;
    }
    
    // Add shake animation to CSS
    const shakeStyle = document.createElement('style');
    shakeStyle.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
    `;
    document.head.appendChild(shakeStyle);
    
    // Clear error on input with success feedback
    const allInputs = document.querySelectorAll('.form-input, .form-textarea, .form-select');
    allInputs.forEach(input => {
        input.addEventListener('input', function() {
            const formGroup = this.closest('.form-group');
            if (formGroup && formGroup.classList.contains('error')) {
                formGroup.classList.remove('error');
                
                // Add success indicator briefly
                if (this.value.trim()) {
                    formGroup.classList.add('success');
                    setTimeout(() => {
                        formGroup.classList.remove('success');
                    }, 1000);
                }
            }
        });
        
        // Real-time validation feedback
        input.addEventListener('blur', function() {
            const formGroup = this.closest('.form-group');
            if (!formGroup) return;
            
            const errorElement = formGroup.querySelector('.form-error');
            
            // Email validation on blur
            if (this.type === 'email' && this.value.trim()) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(this.value.trim())) {
                    formGroup.classList.add('error');
                    if (errorElement) {
                        errorElement.textContent = 'Please enter a valid email address';
                    }
                } else {
                    formGroup.classList.remove('error');
                }
            }
        });
    });
    
    // ================================
    // Admissions Form Handler
    // ================================
    const admissionsForm = document.getElementById('admissions-form');
    if (admissionsForm) {
        admissionsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.classList.add('loading');
                submitBtn.innerHTML = '<span class="loading-spinner"></span> Submitting...';
                
                // Get form data
                const formData = new FormData(this);
                
                // Submit to Formspree (or your backend)
                fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => {
                    if (response.ok) {
                        // Show success message
                        const successMessage = document.getElementById('success-message');
                        if (successMessage) {
                            successMessage.classList.add('show');
                            
                            // Scroll to success message
                            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            
                            // Reset form
                            this.reset();
                            
                            // Add confetti effect
                            createConfetti();
                            
                            // Hide success message after 10 seconds
                            setTimeout(() => {
                                successMessage.classList.remove('show');
                            }, 10000);
                        }
                    } else {
                        throw new Error('Form submission failed');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('There was an error submitting your form. Please try again or contact us directly at info@brightpathacademy.edu.gh');
                })
                .finally(() => {
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                    submitBtn.innerHTML = originalBtnText;
                });
            }
        });
    }
    
    // ================================
    // Contact Form Handler
    // ================================
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Show loading state
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalBtnText = submitBtn.textContent;
                submitBtn.disabled = true;
                submitBtn.classList.add('loading');
                submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
                
                // Get form data
                const formData = new FormData(this);
                
                // Submit to Formspree (or your backend)
                fetch(this.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                })
                .then(response => {
                    if (response.ok) {
                        // Show success message
                        const successMessage = document.getElementById('contact-success-message');
                        if (successMessage) {
                            successMessage.classList.add('show');
                            
                            // Scroll to success message
                            successMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            
                            // Reset form
                            this.reset();
                            
                            // Add confetti effect
                            createConfetti();
                            
                            // Hide success message after 10 seconds
                            setTimeout(() => {
                                successMessage.classList.remove('show');
                            }, 10000);
                        }
                    } else {
                        throw new Error('Form submission failed');
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('There was an error sending your message. Please try again or email us directly at info@brightpathacademy.edu.gh');
                })
                .finally(() => {
                    // Reset button
                    submitBtn.disabled = false;
                    submitBtn.classList.remove('loading');
                    submitBtn.innerHTML = originalBtnText;
                });
            }
        });
    }
    
    // ================================
    // Navbar Background on Scroll
    // ================================
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add scrolled class for shadow effect
            if (scrollTop > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            
            // Hide navbar on scroll down, show on scroll up (optional)
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        }, { passive: true });
    }
    
    // ================================
    // Stats Counter Animation (for homepage)
    // ================================
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const frameDuration = 1000 / 60; // 60fps
            const totalFrames = Math.round(duration / frameDuration);
            let frame = 0;
            
            const counter = setInterval(() => {
                frame++;
                const progress = frame / totalFrames;
                const currentCount = Math.round(target * easeOutQuad(progress));
                
                element.textContent = currentCount.toLocaleString();
                
                if (frame === totalFrames) {
                    clearInterval(counter);
                    element.textContent = target.toLocaleString();
                }
            }, frameDuration);
        };
        
        // Easing function for smooth animation
        const easeOutQuad = (t) => t * (2 - t);
        
        // Observe stat numbers
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    statsObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => statsObserver.observe(stat));
    }
    
    // ================================
    // Current Year for Footer
    // ================================
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
    
    // ================================
    // Back to Top Button (optional enhancement)
    // ================================
    let backToTopBtn = document.getElementById('back-to-top');
    
    // Create back to top button if it doesn't exist
    if (!backToTopBtn) {
        backToTopBtn = document.createElement('button');
        backToTopBtn.id = 'back-to-top';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.innerHTML = '↑';
        backToTopBtn.setAttribute('aria-label', 'Back to top');
        backToTopBtn.setAttribute('title', 'Back to top');
        document.body.appendChild(backToTopBtn);
    }
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 400) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    }, { passive: true });
    
    // Scroll to top on click
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // ================================
    // Programme Filter (for programmes page)
    // ================================
    const programmeFilters = document.querySelectorAll('.programme-filter');
    if (programmeFilters.length > 0) {
        programmeFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Remove active class from all filters
                programmeFilters.forEach(f => f.classList.remove('active'));
                // Add active class to clicked filter
                this.classList.add('active');
                
                const category = this.getAttribute('data-category');
                const programmeCards = document.querySelectorAll('.programme-card');
                
                programmeCards.forEach(card => {
                    if (category === 'all' || card.getAttribute('data-category') === category) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
    
    // ================================
    // Confetti Effect for Form Success
    // ================================
    function createConfetti() {
        const colors = ['#c9a84c', '#0b1f3a', '#faf7f2'];
        const confettiCount = 50;
        
        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'fixed';
            confetti.style.width = '10px';
            confetti.style.height = '10px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.top = '-10px';
            confetti.style.opacity = '1';
            confetti.style.borderRadius = '50%';
            confetti.style.pointerEvents = 'none';
            confetti.style.zIndex = '9999';
            
            document.body.appendChild(confetti);
            
            const fall = confetti.animate([
                { 
                    transform: 'translateY(0) rotate(0deg)', 
                    opacity: 1 
                },
                { 
                    transform: `translateY(${window.innerHeight + 10}px) rotate(${Math.random() * 360}deg)`, 
                    opacity: 0 
                }
            ], {
                duration: 2000 + Math.random() * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            });
            
            fall.onfinish = () => confetti.remove();
        }
    }
    
    // Note: Enhanced scroll animation with stagger is handled above
    // This section has been removed to prevent duplicate observer definitions
    
    // ================================
    // Performance: Throttle scroll events
    // ================================
    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    // ================================
    // Accessibility: Skip to main content
    // ================================
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: var(--gold);
        color: white;
        padding: 8px 16px;
        text-decoration: none;
        z-index: 10000;
        border-radius: 0 0 4px 0;
    `;
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // ================================
    // Image Lazy Loading
    // ================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    if (lazyImages.length > 0) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.getAttribute('data-src');
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
    }
    
    // Support for native lazy loading
    if ('loading' in HTMLImageElement.prototype) {
        const nativeLazyImages = document.querySelectorAll('img[loading="lazy"]');
        nativeLazyImages.forEach(img => {
            img.src = img.dataset.src || img.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // ================================
    // Error Boundary for JavaScript
    // ================================
    window.addEventListener('error', function(e) {
        console.error('JavaScript error caught:', e.message);
        // In production, you might want to log this to an error tracking service
    });
    
    // ================================
    // Page Visibility API for performance
    // ================================
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // Pause animations when tab is not visible
            document.body.classList.add('page-hidden');
        } else {
            // Resume animations when tab becomes visible
            document.body.classList.remove('page-hidden');
        }
    });
    
    console.log('BrightPath Academy website initialized successfully! ✨');
});
