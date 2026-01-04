/* ==================== NAVIGATION FUNCTIONALITY ==================== */
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        updateHamburgerIcon();
    });

    // Close menu when link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            updateHamburgerIcon();
            updateActiveLink(this);
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
        const isClickInsideNav = document.querySelector('.nav-container').contains(event.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            updateHamburgerIcon();
        }
    });

    // Tab functionality
    initializeTabs();
});

function updateHamburgerIcon() {
    const hamburger = document.querySelector('.hamburger');
    const spans = hamburger.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transition = 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
}

function updateActiveLink(activeLink) {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    activeLink.classList.add('active');
}

/* ==================== SCROLL EFFECT FOR NAVBAR ==================== */
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.1)';
    }

    // Update active nav link based on scroll position
    updateActiveNavOnScroll();
});

function updateActiveNavOnScroll() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

/* ==================== INTERSECTION OBSERVER FOR ANIMATIONS ==================== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.8s ease-out forwards';
            entry.target.style.opacity = '1';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation on scroll
document.querySelectorAll('.education-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

/* ==================== BUTTON INTERACTIONS ==================== */
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        // Handle specific button actions
        if (this.textContent.includes('Unduh CV')) {
            handleDownloadCV();
        } else if (this.textContent.includes('Hubungi Saya')) {
            handleContactClick();
        } else if (this.type === 'submit') {
            handleFormSubmit(e);
        }
    });
});

function handleDownloadCV() {
    // Create a simple alert or implement actual download
    showNotification('CV akan diunduh segera...', 'success');
    // To implement actual download: 
    // window.location.href = 'path/to/cv.pdf';
}

function handleContactClick() {
    // Scroll to contact section
    const contactSection = document.getElementById('contact');
    contactSection.scrollIntoView({ behavior: 'smooth' });
    // Focus on first input
    contactSection.querySelector('input').focus();
}

function handleFormSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);

    // Simulate form submission
    showNotification('Pesan Anda berhasil dikirim! 📨', 'success');
    form.reset();

    // Here you could send data to a server:
    // fetch('your-backend-url', {
    //     method: 'POST',
    //     body: formData
    // }).then(response => response.json())
    // .then(data => showNotification('Pesan berhasil dikirim!', 'success'));
}

/* ==================== NOTIFICATION SYSTEM ==================== */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 25px;
        background-color: ${type === 'success' ? '#2ecc71' : '#3498db'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        animation: slideInRight 0.3s ease-out forwards;
        z-index: 9999;
        max-width: 300px;
        font-size: 14px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);

    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/* ==================== SKILL TAG INTERACTIONS ==================== */
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
    });

    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

/* ==================== TIMELINE MARKER INTERACTIONS ==================== */
document.querySelectorAll('.timeline-marker').forEach(marker => {
    marker.addEventListener('click', function() {
        const content = this.parentElement.querySelector('.timeline-content');
        content.style.animation = 'pulse 0.5s ease-out';

        // Add pulse animation temporarily
        const style = document.createElement('style');
        style.textContent = `
            @keyframes pulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }
        `;
        document.head.appendChild(style);
    });
});

/* ==================== INFO ITEM INTERACTIONS ==================== */
document.querySelectorAll('.info-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.borderLeft = '4px solid #3498db';
    });

    item.addEventListener('mouseleave', function() {
        this.style.borderLeft = 'none';
    });
});

/* ==================== PARALLAX EFFECT (OPTIONAL) ==================== */
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    const heroSection = document.querySelector('.hero');

    if (heroSection) {
        // Gentle parallax effect
        heroSection.style.backgroundPosition = `0% ${scrollPosition * 0.5}px`;
    }
});

/* ==================== SMOOTH SCROLL ENHANCEMENTS ==================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ==================== FORM VALIDATION ==================== */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    const inputs = contactForm.querySelectorAll('input, textarea');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateInput(this);
        });

        input.addEventListener('focus', function() {
            this.style.borderColor = '#3498db';
        });
    });
}

function validateInput(input) {
    const value = input.value.trim();
    const isEmail = input.type === 'email';

    if (value === '') {
        input.style.borderColor = '#e74c3c';
        return false;
    }

    if (isEmail && !isValidEmail(value)) {
        input.style.borderColor = '#e74c3c';
        return false;
    }

    input.style.borderColor = '#2ecc71';
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* ==================== LOAD ANIMATIONS ==================== */
window.addEventListener('load', function() {
    document.body.style.animation = 'fadeIn 0.5s ease-out';
});

/* ==================== PRINT FUNCTIONALITY ==================== */
window.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        window.print();
    }
});

/* ==================== TAB FUNCTIONALITY ==================== */
function initializeTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');

            // Remove active class from all buttons and contents
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked button and corresponding content
            this.classList.add('active');
            document.getElementById(tabName).classList.add('active');
        });
    });

    // Set first tab as active by default
    if (tabButtons.length > 0) {
        tabButtons[0].classList.add('active');
    }
    if (tabContents.length > 0) {
        tabContents[0].classList.add('active');
    }
}
