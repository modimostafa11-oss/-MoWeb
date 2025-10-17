/*

Tooplate 2140 Stellaris Research

https://www.tooplate.com/view/2140-stellaris-research

*/

// JavaScript Document

// Language detection and support
function getCurrentLanguage() {
    const html = document.documentElement;
    return html.lang || html.getAttribute('dir') === 'rtl' ? 'ar' : 'en';
}

function getLocalizedMessage(key) {
    const messages = {
        en: {
            formSubmit: 'Thank you for your message! I will get back to you soon.',
            researchProposal: 'Research proposal submitted! 🌌 (This is a demo)'
        },
        ar: {
            formSubmit: 'شكراً لك على رسالتك! سأتواصل معك قريباً.',
            researchProposal: 'تم إرسال الاقتراح! 🌌 (هذا عرض تجريبي)'
        }
    };
    
    const lang = getCurrentLanguage();
    return messages[lang][key] || messages.en[key];
}

// Starfield Background Animation
const canvas = document.getElementById('starfield');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Star {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.z = Math.random() * 1000;
            this.prevX = this.x;
            this.prevY = this.y;
        }

        update() {
            this.z -= 2;
            if (this.z <= 0) {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.z = 1000;
                this.prevX = this.x;
                this.prevY = this.y;
            }

            this.prevX = this.x;
            this.prevY = this.y;

            this.x = (this.x - canvas.width / 2) * (1000 / this.z) + canvas.width / 2;
            this.y = (this.y - canvas.height / 2) * (1000 / this.z) + canvas.height / 2;
        }

        draw() {
            const opacity = Math.max(0, 1 - this.z / 1000);
            const size = Math.max(0, (1000 - this.z) / 1000 * 3);

            ctx.save();
            ctx.globalAlpha = opacity;
            ctx.beginPath();
            ctx.arc(this.x, this.y, size, 0, Math.PI * 2);
            ctx.fillStyle = '#f8fafc';
            ctx.fill();

            // Draw trail
            if (size > 1) {
                ctx.beginPath();
                ctx.moveTo(this.prevX, this.prevY);
                ctx.lineTo(this.x, this.y);
                ctx.strokeStyle = '#8b5cf6';
                ctx.lineWidth = size * 0.5;
                ctx.stroke();
            }
            ctx.restore();
        }
    }

    function initStars() {
        stars = [];
        for (let i = 0; i < 800; i++) {
            stars.push(new Star());
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(15, 15, 35, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        stars.forEach(star => {
            star.update();
            star.draw();
        });

        requestAnimationFrame(animate);
    }

    // Initialize starfield
    initStars();
    animate();

    // Handle window resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initStars();
    });
}

// Create floating cosmic particles
function createCosmicParticles() {
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'cosmic-particle';
        particle.style.width = Math.random() * 6 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = Math.random() * 4 + 6 + 's';
        document.body.appendChild(particle);
    }
}

// Mission Tabs Functionality
const missionTabs = document.querySelectorAll('.mission-tab');
const missionContents = document.querySelectorAll('.mission-content');

if (missionTabs.length > 0) {
    missionTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            missionTabs.forEach(t => t.classList.remove('active'));
            missionContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked tab
            tab.classList.add('active');

            // Show corresponding content
            const tabId = tab.getAttribute('data-tab');
            const contentElement = document.getElementById(tabId + '-content');
            if (contentElement) {
                contentElement.classList.add('active');
            }
        });
    });
}

// Mobile menu toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navMenu = document.getElementById('nav-menu');

if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    // Fade in sections
    const sections = document.querySelectorAll('.fade-in');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
            section.classList.add('visible');
        }
    });
});

// Form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert(getLocalizedMessage('formSubmit'));
        contactForm.reset();
    });
}

// Active menu highlighting based on scroll position
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav ul a, .nav-menu a');

if (sections.length > 0 && navLinks.length > 0) {
    // Create an Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '-30% 0px -70% 0px',
        threshold: 0
    };
    
    function onIntersect(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Get the id of the section that's in view
                const activeId = entry.target.getAttribute('id');
                
                // Remove active class from all links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });
                
                // Add active class to the link that corresponds to the section in view
                const activeLink = document.querySelector(`nav ul a[href="#${activeId}"], .nav-menu a[href="#${activeId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }
    
    const observer = new IntersectionObserver(onIntersect, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Set home as active by default when page loads
    document.addEventListener('DOMContentLoaded', () => {
        const homeLink = document.querySelector('nav ul a[href="#home"], .nav-menu a[href="#home"]');
        if (homeLink) {
            homeLink.classList.add('active');
        }
    });
    
    // Update active state when clicking on navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Only update if it's a section link (not language switcher)
            if (this.getAttribute('href').startsWith('#')) {
                navLinks.forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
}

// Animate skill bars when they come into view
const skillBars = document.querySelectorAll('.skill-progress');
if (skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 300);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });
}

// Project tabs functionality (if exists)
const projectTabs = document.querySelectorAll('.mission-tab');
if (projectTabs.length > 0) {
    projectTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            projectTabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.mission-content').forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            const tabId = tab.getAttribute('data-tab');
            const contentElement = document.getElementById(tabId + '-content');
            if (contentElement) {
                contentElement.classList.add('active');
            }
        });
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    createCosmicParticles();
    
    // Initialize all components
    console.log('Website initialized in ' + getCurrentLanguage() + ' language');
});

// Handle language switcher clicks
document.querySelectorAll('.lang-switcher, .lang-btn').forEach(switcher => {
    switcher.addEventListener('click', function(e) {
        // Allow default behavior (navigation to other language page)
        // No need to prevent default
        console.log('Switching language...');
    });
});

// Enhanced error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// Export functions for global access (if needed)
window.StellarisApp = {
    getCurrentLanguage,
    getLocalizedMessage
};