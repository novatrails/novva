// Nova Trails - Inline Component Loader (No CORS Issues)
// This creates the header and footer directly without external file loading

document.addEventListener('DOMContentLoaded', function() {
    // Create header inline
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = `
            <!-- Header Component for Nova Trails -->
            <header class="header" id="header">
                <div class="header-container">
                    <!-- Logo -->
                    <a href="index.html" class="logo">
                        <img src="images/logo.jpg" alt="Nova Trails Logo" class="logo-img">
                        <span>Nova Trails</span>
                    </a>

                    <!-- Navigation Menu -->
                    <nav class="nav">
                        <ul class="nav-menu" id="nav-menu">
                            <li><a href="index.html" class="nav-link">Home</a></li>
                            <li><a href="about.html" class="nav-link">About</a></li>
                            <li><a href="destinations.html" class="nav-link">Destinations</a></li>
                            <li><a href="blog.html" class="nav-link">Blog</a></li>
                            <li><a href="traveltips.html" class="nav-link">Travel Tips</a></li>
                            <li><a href="contact.html" class="nav-link">Contact</a></li>
                        </ul>
                        <a href="contact.html" class="cta-button">Plan Your Adventure</a>
                    </nav>

                    <!-- Mobile Menu Toggle -->
                    <div class="mobile-toggle" id="mobile-toggle">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </header>

            <style>
                /* Header Styles */
                .header {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    z-index: 1000;
                    background: transparent;
                    backdrop-filter: blur(0px);
                    border-bottom: 1px solid transparent;
                    transition: all 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
                }

                .header.scrolled {
                    background: rgba(34, 50, 34, 0.98);
                    backdrop-filter: blur(20px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                }

                .header-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    height: 80px;
                }

                /* Logo Styles */
                .logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-size: 24px;
                    font-weight: 700;
                    color: white;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }

                .header.scrolled .logo {
                    color: #d4edaa;
                }

                .logo:hover {
                    transform: scale(1.05);
                }

                .logo-img {
                    width: 40px;
                    height: 40px;
                    object-fit: contain;
                    border-radius: 8px;
                    transition: all 0.3s ease;
                }

                .logo:hover .logo-img {
                    transform: scale(1.05);
                }

                /* Navigation Styles */
                .nav {
                    display: flex;
                    align-items: center;
                    gap: 40px;
                }

                .nav-menu {
                    display: flex;
                    list-style: none;
                    gap: 32px;
                    align-items: center;
                    margin: 0;
                    padding: 0;
                }

                .nav-link {
                    color: rgba(255, 255, 255, 0.9);
                    text-decoration: none;
                    font-weight: 500;
                    font-size: 16px;
                    position: relative;
                    padding: 8px 0;
                    transition: all 0.3s ease;
                }

                .header.scrolled .nav-link {
                    color: #e8f5e9;
                }

                .nav-link::after {
                    content: '';
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 0;
                    height: 2px;
                    background: linear-gradient(135deg, #8bc34a 0%, #5a8f3d 100%);
                    transition: width 0.3s ease;
                }

                .nav-link:hover {
                    color: #a5d6a7;
                }

                .nav-link:hover::after {
                    width: 100%;
                }

                .nav-link.active {
                    color: #a5d6a7;
                }

                .nav-link.active::after {
                    width: 100%;
                }

                /* CTA Button */
                .cta-button {
                    background: linear-gradient(135deg, #8bc34a 0%, #5a8f3d 100%);
                    color: white;
                    padding: 12px 24px;
                    border-radius: 50px;
                    text-decoration: none;
                    font-weight: 600;
                    font-size: 16px;
                    border: none;
                    cursor: pointer;
                    position: relative;
                    overflow: hidden;
                    transition: all 0.3s ease;
                    box-shadow: 0 4px 15px rgba(139, 195, 74, 0.3);
                }

                .cta-button:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px rgba(139, 195, 74, 0.4);
                }

                /* Mobile Menu Toggle */
                .mobile-toggle {
                    display: none;
                    flex-direction: column;
                    cursor: pointer;
                    gap: 4px;
                    padding: 8px;
                }

                .mobile-toggle span {
                    width: 25px;
                    height: 3px;
                    background: #e8f5e9;
                    border-radius: 2px;
                    transition: all 0.3s ease;
                }

                .mobile-toggle.active span:nth-child(1) {
                    transform: rotate(45deg) translate(6px, 6px);
                }

                .mobile-toggle.active span:nth-child(2) {
                    opacity: 0;
                }

                .mobile-toggle.active span:nth-child(3) {
                    transform: rotate(-45deg) translate(6px, -6px);
                }

                /* Responsive Design */
                @media (max-width: 768px) {
                    .header-container {
                        padding: 0 16px;
                        height: 70px;
                    }

                    .nav-menu {
                        position: fixed;
                        top: 70px;
                        left: 0;
                        right: 0;
                        background: rgba(34, 50, 34, 0.98);
                        backdrop-filter: blur(20px);
                        flex-direction: column;
                        padding: 20px;
                        gap: 20px;
                        transform: translateY(-100%);
                        opacity: 0;
                        visibility: hidden;
                        transition: all 0.3s ease;
                        border-bottom: 1px solid rgba(0, 0, 0, 0.1);
                    }

                    .nav-menu.active {
                        transform: translateY(0);
                        opacity: 1;
                        visibility: visible;
                    }

                    .mobile-toggle {
                        display: flex;
                    }

                    .nav {
                        gap: 20px;
                    }

                    .cta-button {
                        padding: 10px 20px;
                        font-size: 14px;
                    }

                    .logo {
                        font-size: 20px;
                    }

                    .logo-img {
                        width: 35px;
                        height: 35px;
                    }
                }

                @media (max-width: 480px) {
                    .header-container {
                        padding: 0 16px;
                        height: 60px;
                    }

                    .nav-menu {
                        top: 60px;
                    }

                    .logo {
                        font-size: 18px;
                    }

                    .logo-img {
                        width: 30px;
                        height: 30px;
                    }

                    .cta-button {
                        padding: 8px 16px;
                        font-size: 13px;
                    }
                }
            </style>
        `;

        // Initialize header functionality
        initializeHeader();
    }

    // Create footer inline
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = `
            <!-- Footer Component for Nova Trails -->
            <footer class="footer">
                <div class="footer-container">
                    <!-- Newsletter Section -->
                    <div class="newsletter-section">
                        <div class="newsletter-content">
                            <h3>Stay Connected with Nova Trails</h3>
                            <p>Get the latest travel inspiration, exclusive deals, and insider tips delivered to your inbox.</p>
                            <form class="newsletter-form" id="newsletter-form">
                                <div class="input-group">
                                    <input type="email" class="newsletter-input" placeholder="Enter your email address" required>
                                    <button type="submit" class="newsletter-button">
                                        Subscribe
                                        <span class="send-icon">→</span>
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    <!-- Main Footer Content -->
                    <div class="footer-main">
                        <!-- Company Info -->
                        <div class="footer-section">
                            <div class="footer-logo">
                                <img src="images/logo.jpg" alt="Nova Trails Logo" class="logo-img">
                                <span>Nova Trails</span>
                            </div>
                            <p class="footer-description">
                                We create extraordinary adventures that connect you with the world's most incredible destinations and untouched wilderness experiences.
                            </p>
                            <div class="social-links">
                                <a href="#" class="social-link" aria-label="Facebook">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                                    </svg>
                                </a>
                                <a href="#" class="social-link" aria-label="Instagram">
                                    <svg viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.948-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div class="footer-section">
                            <h3 class="footer-title">Quick Links</h3>
                            <ul class="footer-links">
                                <li><a href="index.html" class="footer-link">Home</a></li>
                                <li><a href="about.html" class="footer-link">About Us</a></li>
                                <li><a href="destinations.html" class="footer-link">Destinations</a></li>
                                <li><a href="blog.html" class="footer-link">Blog</a></li>
                                <li><a href="contact.html" class="footer-link">Contact</a></li>
                            </ul>
                        </div>

                        <!-- Services -->
                        <div class="footer-section">
                            <h3 class="footer-title">Services</h3>
                            <ul class="footer-links">
                                <li><a href="arusha.html" class="footer-link">Safari Tours</a></li>
                                <li><a href="kilimanjaro.html" class="footer-link">Kilimanjaro Climbs</a></li>
                                <li><a href="zanzibar.html" class="footer-link">Beach Escapes</a></li>
                                <li><a href="destinations.html" class="footer-link">Cultural Experiences</a></li>
                                <li><a href="traveltips.html" class="footer-link">Travel Tips</a></li>
                            </ul>
                        </div>

                        <!-- Contact Info -->
                        <div class="footer-section">
                            <h3 class="footer-title">Contact Info</h3>
                            <div class="contact-info">
                                <div class="contact-item">
                                    <span class="contact-icon">📍</span>
                                    <span>Arusha, Tanzania</span>
                                </div>
                                <div class="contact-item">
                                    <span class="contact-icon">📞</span>
                                    <span>+255 123 456 789</span>
                                </div>
                                <div class="contact-item">
                                    <span class="contact-icon">✉️</span>
                                    <span>info@novatrails.com</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Footer Bottom -->
                    <div class="footer-bottom">
                        <div class="footer-bottom-content">
                            <p>&copy; 2025 Nova Trails. All rights reserved.</p>
                            <div class="footer-bottom-links">
                                <a href="terms.html">Terms of Service</a>
                                <a href="cookies.html">Cookie Policy</a>
                                <a href="contact.html">Privacy Policy</a>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>

            <!-- Back to Top Button -->
            <button class="back-to-top" id="back-to-top" aria-label="Back to top">↑</button>

            <style>
                /* Footer Styles */
                .footer {
                    background: linear-gradient(135deg, #1e3a1e 0%, #2d4d2d 100%);
                    color: white;
                    position: relative;
                    overflow: hidden;
                }

                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 0 20px;
                }

                .newsletter-section {
                    background: rgba(255, 255, 255, 0.05);
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 40px 0;
                    text-align: center;
                }

                .newsletter-content h3 {
                    font-size: 24px;
                    font-weight: 600;
                    margin-bottom: 12px;
                    color: #f8fafc;
                }

                .newsletter-content p {
                    color: #cbd5e1;
                    margin-bottom: 32px;
                    font-size: 16px;
                }

                .newsletter-form {
                    max-width: 500px;
                    margin: 0 auto;
                }

                .input-group {
                    display: flex;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 50px;
                    padding: 6px;
                    backdrop-filter: blur(10px);
                    border: 1px solid rgba(255, 255, 255, 0.2);
                }

                .newsletter-input {
                    flex: 1;
                    border: none;
                    background: transparent;
                    padding: 12px 20px;
                    color: white;
                    font-size: 16px;
                    outline: none;
                }

                .newsletter-button {
                    background: linear-gradient(135deg, #8bc34a 0%, #5a8f3d 100%);
                    border: none;
                    color: white;
                    padding: 12px 24px;
                    border-radius: 50px;
                    font-weight: 600;
                    cursor: pointer;
                    transition: all 0.3s ease;
                }

                .footer-main {
                    padding: 60px 0 40px;
                    display: grid;
                    grid-template-columns: 2fr 1fr 1fr 1.5fr;
                    gap: 40px;
                }

                .footer-section h3.footer-title {
                    font-size: 18px;
                    font-weight: 600;
                    margin-bottom: 20px;
                    color: #f8fafc;
                }

                .footer-logo {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    font-size: 24px;
                    font-weight: 700;
                    color: #f8fafc;
                    margin-bottom: 20px;
                }

                .footer-logo .logo-img {
                    width: 40px;
                    height: 40px;
                    object-fit: contain;
                    border-radius: 8px;
                }

                .footer-description {
                    color: #cbd5e1;
                    line-height: 1.6;
                    margin-bottom: 24px;
                    font-size: 15px;
                }

                .social-links {
                    display: flex;
                    gap: 12px;
                }

                .social-link {
                    width: 44px;
                    height: 44px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #cbd5e1;
                    transition: all 0.3s ease;
                    text-decoration: none;
                }

                .social-link svg {
                    width: 20px;
                    height: 20px;
                }

                .footer-links {
                    list-style: none;
                    margin: 0;
                    padding: 0;
                }

                .footer-links li {
                    margin-bottom: 12px;
                }

                .footer-link {
                    color: #cbd5e1;
                    text-decoration: none;
                    font-size: 15px;
                    transition: all 0.3s ease;
                }

                .footer-link:hover {
                    color: #8bc34a;
                }

                .contact-info {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                }

                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    color: #cbd5e1;
                    font-size: 15px;
                }

                .footer-bottom {
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 24px 0;
                }

                .footer-bottom-content {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    flex-wrap: wrap;
                    gap: 16px;
                }

                .footer-bottom p {
                    color: #94a3b8;
                    font-size: 14px;
                    margin: 0;
                }

                .footer-bottom-links {
                    display: flex;
                    gap: 24px;
                }

                .footer-bottom-links a {
                    color: #94a3b8;
                    text-decoration: none;
                    font-size: 14px;
                }

                .back-to-top {
                    position: fixed;
                    bottom: 30px;
                    right: 30px;
                    width: 50px;
                    height: 50px;
                    background: linear-gradient(135deg, #8bc34a 0%, #5a8f3d 100%);
                    color: white;
                    border-radius: 50%;
                    border: none;
                    cursor: pointer;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                    opacity: 0;
                    visibility: hidden;
                    transition: all 0.3s ease;
                    z-index: 999;
                }

                .back-to-top.visible {
                    opacity: 1;
                    visibility: visible;
                }

                @media (max-width: 768px) {
                    .footer-main {
                        grid-template-columns: 1fr;
                        gap: 32px;
                        padding: 40px 0 30px;
                    }

                    .input-group {
                        flex-direction: column;
                        gap: 12px;
                    }

                    .footer-bottom-content {
                        flex-direction: column;
                        text-align: center;
                    }
                }
            </style>
        `;

        // Initialize footer functionality
        initializeFooter();
    }

    // Header functionality
    function initializeHeader() {
        const header = document.getElementById('header');
        const mobileToggle = document.getElementById('mobile-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (!header || !mobileToggle || !navMenu) return;

        // Header scroll effect
        function handleScroll() {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Mobile menu toggle
        function toggleMobileMenu() {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        }

        // Event listeners
        window.addEventListener('scroll', handleScroll);
        mobileToggle.addEventListener('click', toggleMobileMenu);

        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Set active nav link based on current page
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            }
        });
    }

    // Footer functionality
    function initializeFooter() {
        const backToTop = document.getElementById('back-to-top');
        const newsletterForm = document.getElementById('newsletter-form');

        // Back to top button functionality
        function handleScroll() {
            if (window.scrollY > 300) {
                backToTop?.classList.add('visible');
            } else {
                backToTop?.classList.remove('visible');
            }
        }

        // Newsletter form submission
        function handleNewsletterSubmit(e) {
            e.preventDefault();
            const email = e.target.querySelector('.newsletter-input').value;
            console.log('Newsletter subscription for:', email);
            alert('Thank you for subscribing to our newsletter!');
            e.target.reset();
        }

        // Event listeners
        window.addEventListener('scroll', handleScroll);
        
        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            });
        }

        if (newsletterForm) {
            newsletterForm.addEventListener('submit', handleNewsletterSubmit);
        }
    }
});