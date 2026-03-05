// ===== DOM ELEMENTS =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navbar = document.getElementById('navbar');
const contactForm = document.getElementById('contactForm');
const currentYear = new Date().getFullYear();
const downloadBtn = document.getElementById('downloadCV');

// ===== NAVIGATION =====
// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.setAttribute('aria-expanded', navLinks.classList.contains('active'));
    
    // Toggle icon
    const icon = menuToggle.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Update active nav link based on scroll position
    const sections = document.querySelectorAll('section');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

// ===== CV DOWNLOAD TRACKING =====
if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        console.log('CV Download initiated');
        // You can add analytics tracking here
        showNotification('CV download started! Thank you for your interest.', 'success');
    });
}

// Track all download buttons
document.querySelectorAll('[download]').forEach(btn => {
    btn.addEventListener('click', function() {
        const fileName = this.getAttribute('download') || 'CV';
        console.log(`Downloading: ${fileName}`);
        // Optional: Show notification
        showNotification('Downloading CV...', 'success');
    });
});

// ===== FORM HANDLING =====
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);
        
        // Validation
        if (!validateForm(data)) {
            return;
        }
        
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        // Simulate API call (replace with actual backend integration)
        try {
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            showNotification('Message sent successfully! I\'ll get back to you within 24 hours.', 'success');
            
            // Reset form
            contactForm.reset();
        } catch (error) {
            showNotification('Something went wrong. Please try again or email me directly.', 'error');
        } finally {
            // Restore button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// Form validation
function validateForm(data) {
    // Required fields
    if (!data.name || !data.email || !data.subject || !data.message) {
        showNotification('Please fill in all required fields.', 'error');
        return false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('Please enter a valid email address.', 'error');
        return false;
    }
    
    // Message length
    if (data.message.length < 10) {
        showNotification('Message should be at least 10 characters.', 'error');
        return false;
    }
    
    return true;
}

// Notification system
function showNotification(message, type) {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    // Update copyright year
    document.getElementById('currentYear').textContent = currentYear;
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            const targetElement = document.querySelector(href);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add typing effect to hero title
    typeWriterEffect();
    
    // Initialize scroll position for navbar
    window.dispatchEvent(new Event('scroll'));
    
    // Check if CV file exists (optional, but good practice)
    checkCVFile();
});

// ===== TYPING EFFECT =====
function typeWriterEffect() {
    const title = document.querySelector('.hero-title .highlight');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 80);
        }
    }
    
    // Start typing after a short delay
    setTimeout(typeWriter, 500);
}

// ===== CHECK CV FILE (Optional) =====
function checkCVFile() {
    // This is just a friendly reminder - doesn't actually check if file exists
    console.log('Make sure your CV file is named exactly: "Tebogo N.S Seme.pdf" and is in the same folder as your HTML file');
}

// ===== ADD SCROLL REVEAL ANIMATIONS (Optional) =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections for reveal animations
document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal-section');
    observer.observe(section);
});

// Observe skill categories
document.querySelectorAll('.skill-category').forEach(card => {
    card.classList.add('reveal-card');
    observer.observe(card);
});

// Observe project cards
document.querySelectorAll('.project-card').forEach(card => {
    card.classList.add('reveal-card');
    observer.observe(card);
});

// Add CSS for reveal animations
const style = document.createElement('style');
style.textContent = `
    .reveal-section, .reveal-card {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }
    
    .reveal-section.revealed, .reveal-card.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .reveal-card {
        transition-delay: 0.1s;
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;

document.head.appendChild(style);