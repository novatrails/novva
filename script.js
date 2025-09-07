// Common JavaScript for Nova Trails Website

// Load common header and footer
function loadCommonComponents() {
    // Load header
    fetch('header.html')
        .then(response => response.text())
        .then(data => {
            const headerDiv = document.getElementById('common-header');
            if (headerDiv) {
                headerDiv.innerHTML = data;
            }
        })
        .catch(error => console.error('Error loading header:', error));

    // Load footer
    fetch('footer.html')
        .then(response => response.text())
        .then(data => {
            const footerDiv = document.getElementById('common-footer');
            if (footerDiv) {
                footerDiv.innerHTML = data;
            }
        })
        .catch(error => console.error('Error loading footer:', error));
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadCommonComponents();
});

// Header scroll effect
function initHeaderScroll() {
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// Mobile menu toggle
function initMobileMenu() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
}

// Travel Inquiry Modal functionality
function initBookingModal() {
    const modal = document.getElementById('inquiryModal');
    const modalClose = document.getElementById('modalClose');
    const travelForm = document.getElementById('travelInquiryForm');

    if (!modal) return;

    // Function to open modal (used by Book Now buttons)
    window.openBookingModal = function() {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close when clicking outside modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // Form submission
    if (travelForm) {
        travelForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate required fields
            const requiredFields = travelForm.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value) {
                    field.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    field.style.borderColor = '#cbd5e1';
                }
            });
            
            if (isValid) {
                alert('Thank you for your inquiry! We will contact you shortly to plan your adventure.');
                modal.classList.remove('active');
                document.body.style.overflow = '';
                travelForm.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });

        // Reset field styles when user starts typing
        const inputs = travelForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = '#cbd5e1';
            });
        });

        // Set minimum date for date inputs to today
        const today = new Date().toISOString().split('T')[0];
        const startDateInput = document.getElementById('startDate');
        const endDateInput = document.getElementById('endDate');
        
        if (startDateInput) {
            startDateInput.min = today;
        }
        if (endDateInput) {
            endDateInput.min = today;
        }

        // Update end date min when start date changes
        if (startDateInput && endDateInput) {
            startDateInput.addEventListener('change', function() {
                endDateInput.min = this.value;
            });
        }
    }
}

// Newsletter form functionality
function initNewsletterForm() {
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = e.target.querySelector('.newsletter-input').value;
            
            // Simple email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailRegex.test(email)) {
                // Simulate success
                const button = e.target.querySelector('.newsletter-button');
                const originalText = button.innerHTML;
                button.innerHTML = '<span>✓ Subscribed!</span>';
                button.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
                
                setTimeout(() => {
                    button.innerHTML = originalText;
                    button.style.background = 'linear-gradient(135deg, #8bc34a 0%, #5a8f3d 100%)';
                    e.target.querySelector('.newsletter-input').value = '';
                }, 2000);
            } else {
                // Show error state
                const input = e.target.querySelector('.newsletter-input');
                input.style.borderColor = '#ef4444';
                input.placeholder = 'Please enter a valid email';
                
                setTimeout(() => {
                    input.style.borderColor = '';
                    input.placeholder = 'Enter your email';
                }, 2000);
            }
        });
    }
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate required fields
            const requiredFields = contactForm.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    field.style.borderColor = '#ef4444';
                    isValid = false;
                } else {
                    field.style.borderColor = '#e2e8f0';
                }
            });
            
            if (isValid) {
                // Show success message
                showSuccessMessage(contactForm);
            } else {
                // Show error message
                alert('Please fill in all required fields.');
            }
        });

        // Reset field styles when user starts typing
        const inputs = contactForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                input.style.borderColor = '#e2e8f0';
            });
        });
    }
}

// Success message function for contact form
function showSuccessMessage(form) {
    const formContainer = form.parentElement;
    
    // Create success message
    const successDiv = document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.innerHTML = `
        <div class="success-icon">✓</div>
        <h4 class="success-title">Message Sent Successfully!</h4>
        <p class="success-message">Thank you for contacting us! Our travel experts will review your message and get back to you within 24 hours with personalized recommendations for your Tanzania adventure.</p>
    `;
    
    // Hide form and show success message
    form.style.display = 'none';
    formContainer.insertBefore(successDiv, form);
    
    // Reset form after a delay
    setTimeout(() => {
        form.reset();
        form.style.display = 'block';
        successDiv.remove();
    }, 5000);
}

// Smooth scroll behavior
function initSmoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Enhanced scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Animate various sections on scroll
    const animatedElements = document.querySelectorAll('.contact-method, .faq-item, .info-item, .wildlife-item, .season-card, .experience-card, .safari-card');
    animatedElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(element);
    });
}

// Enhanced hover effects for cards
function initCardHoverEffects() {
    // Experience cards hover effects
    const experienceCards = document.querySelectorAll('.experience-card');
    experienceCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const image = card.querySelector('.experience-image');
            if (image) {
                image.style.transform = 'scale(1.05)';
                image.style.transition = 'transform 0.6s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const image = card.querySelector('.experience-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });

    // Safari cards hover effects
    const safariCards = document.querySelectorAll('.safari-card');
    safariCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            const image = card.querySelector('.safari-image');
            if (image) {
                image.style.transform = 'scale(1.05)';
                image.style.transition = 'transform 0.6s ease';
            }
        });
        
        card.addEventListener('mouseleave', () => {
            const image = card.querySelector('.safari-image');
            if (image) {
                image.style.transform = 'scale(1)';
            }
        });
    });

    // Season cards hover effects
    const seasonCards = document.querySelectorAll('.season-card');
    seasonCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.background = 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.background = 'white';
        });
    });

    // Contact methods hover effects
    const contactMethods = document.querySelectorAll('.contact-method');
    contactMethods.forEach(method => {
        method.addEventListener('mouseenter', () => {
            const icon = method.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        method.addEventListener('mouseleave', () => {
            const icon = method.querySelector('.contact-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Copy contact info to clipboard functionality
function initContactInfoCopy() {
    const contactInfoElements = document.querySelectorAll('.contact-info');
    contactInfoElements.forEach(element => {
        element.addEventListener('click', () => {
            const text = element.textContent;
            navigator.clipboard.writeText(text).then(() => {
                // Show temporary feedback
                const originalText = element.textContent;
                element.textContent = 'Copied!';
                element.style.color = '#10b981';
                
                setTimeout(() => {
                    element.textContent = originalText;
                    element.style.color = '#8bc34a';
                }, 1500);
            });
        });
        
        // Add hover effect to indicate clickable
        element.style.cursor = 'pointer';
        element.addEventListener('mouseenter', () => {
            element.style.opacity = '0.8';
        });
        element.addEventListener('mouseleave', () => {
            element.style.opacity = '1';
        });
    });
}

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initHeaderScroll();
    initMobileMenu();
    initBookingModal();
    initNewsletterForm();
    initContactForm();
    initSmoothScroll();
    initScrollAnimations();
    initCardHoverEffects();
    initContactInfoCopy();
});

// Export functions for manual use if needed
window.NovaTrailsScripts = {
    initHeaderScroll,
    initMobileMenu,
    initBookingModal,
    initNewsletterForm,
    initContactForm,
    initSmoothScroll,
    initScrollAnimations,
    initCardHoverEffects,
    initContactInfoCopy
};
