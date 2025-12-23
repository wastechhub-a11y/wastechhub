// ========================================
// WAS TECH HUB - COMPLETE JAVASCRIPT
// ========================================

// ========================================
// NAVIGATION
// ========================================

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileMenuToggle.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
});

// Close mobile menu when clicking a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const scrollPos = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });

    // Navbar shadow on scroll
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// TESTIMONIALS SLIDER
// ========================================

const testimonialsSlider = document.getElementById('testimonialsSlider');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentSlide = 0;
const cardsPerView = window.innerWidth > 968 ? 3 : 1;

// Auto-hide testimonials for slider effect
function updateSlider() {
    testimonialCards.forEach((card, index) => {
        if (index >= currentSlide && index < currentSlide + cardsPerView) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

prevBtn.addEventListener('click', () => {
    if (currentSlide > 0) {
        currentSlide--;
        updateSlider();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentSlide < testimonialCards.length - cardsPerView) {
        currentSlide++;
        updateSlider();
    }
});

// Initialize slider
updateSlider();

// Auto-slide every 5 seconds
setInterval(() => {
    if (currentSlide < testimonialCards.length - cardsPerView) {
        currentSlide++;
    } else {
        currentSlide = 0;
    }
    updateSlider();
}, 5000);

// ========================================
// FAQ ACCORDION
// ========================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Close all other items
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove('active');
            }
        });
        
        // Toggle current item
        item.classList.toggle('active');
    });
});

// ========================================
// FORMS HANDLING
// ========================================

// Booking Form
const bookingForm = document.getElementById('bookingForm');
bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('bookingName').value;
    const phone = document.getElementById('bookingPhone').value;
    const service = document.getElementById('bookingService').value;
    const message = document.getElementById('bookingMessage').value;

    // Create WhatsApp message
    const whatsappMessage = `Hello WAS Tech Hub! I'm interested in your services.%0A%0AName: ${name}%0APhone: ${phone}%0AService: ${service}%0AMessage: ${message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/2347073971585?text=${whatsappMessage}`, '_blank');
    
    // Reset form
    bookingForm.reset();
    
    // Show success message
    alert('Thank you! Redirecting you to WhatsApp to complete your inquiry.');
});

// Contact Form
const contactForm = document.getElementById('contactForm');
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const phone = document.getElementById('contactPhone').value;
    const email = document.getElementById('contactEmail').value;
    const service = document.getElementById('contactService').value;
    const message = document.getElementById('contactMessage').value;

    // Create WhatsApp message
    const whatsappMessage = `Hello WAS Tech Hub!%0A%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email}%0AService: ${service}%0AMessage: ${message}`;
    
    // Open WhatsApp
    window.open(`https://wa.me/2347073971585?text=${whatsappMessage}`, '_blank');
    
    // Reset form
    contactForm.reset();
    
    // Show success message
    alert('Thank you for contacting us! Redirecting you to WhatsApp.');
});

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('newsletterEmail').value;
    
    // In a real application, you would send this to a server
    alert(`Thank you for subscribing with ${email}! You'll receive our latest updates and offers.`);
    
    // Reset form
    newsletterForm.reset();
});

// ========================================
// LIVE CHAT WIDGET
// ========================================

const chatToggle = document.getElementById('chatToggle');
const chatBox = document.getElementById('chatBox');
const chatClose = document.getElementById('chatClose');

chatToggle.addEventListener('click', () => {
    chatBox.classList.toggle('active');
});

chatClose.addEventListener('click', () => {
    chatBox.classList.remove('active');
});

// ========================================
// SMOOTH SCROLL ENHANCEMENT
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========================================
// SCROLL ANIMATIONS
// ========================================

// Intersection Observer for fade-in animations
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

// Observe all cards and sections
document.querySelectorAll('.service-card, .blog-card, .promo-card, .testimonial-card, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ========================================
// UTILITY FUNCTIONS
// ========================================

// Back to top button (optional enhancement)
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        // You can add a back-to-top button here if desired
    }
});

// Initialize all animations on page load
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

console.log('WAS Tech Hub website loaded successfully!');