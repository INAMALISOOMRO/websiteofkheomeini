// Mobile Menu Toggle
function toggleMobileMenu() {
    const navMenu = document.getElementById('navMenu');
    navMenu.classList.toggle('active');
}

// Smooth Scroll for Anchor Links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Doctor Search Functionality
function searchDoctors() {
    const searchInput = document.getElementById('doctorSearch');
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const doctorCards = document.querySelectorAll('.doctor-card');
    
    doctorCards.forEach(card => {
        const doctorName = card.querySelector('h3').textContent.toLowerCase();
        const specialty = card.querySelector('.doctor-specialty').textContent.toLowerCase();
        
        if (doctorName.includes(searchTerm) || specialty.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Book Appointment Function
function bookAppointment(doctorName) {
    alert(`Booking appointment with ${doctorName}. This feature will be implemented soon!`);
    // In real implementation, this would open a booking form or redirect to booking page
}

// Service Details Function
function showServiceDetails(serviceName) {
    alert(`Learn more about ${serviceName}. This feature will be implemented soon!`);
    // In real implementation, this would show detailed information or redirect to service page
}

// Get Directions Function
function getDirections(location) {
    // Open Google Maps with the location
    const address = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${address}`, '_blank');
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(event) {
    const navMenu = document.getElementById('navMenu');
    const menuBtn = document.querySelector('.mobile-menu-btn');
    
    if (navMenu && menuBtn) {
        if (!navMenu.contains(event.target) && !menuBtn.contains(event.target)) {
            navMenu.classList.remove('active');
        }
    }
});

// Sticky Navigation Highlight
window.addEventListener('scroll', function() {
    const nav = document.querySelector('.main-nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    } else {
        nav.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
    }
});

// Form Validation (for future contact/appointment forms)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!input.value.trim()) {
            isValid = false;
            input.style.borderColor = '#dc2626';
        } else {
            input.style.borderColor = '#d1d5db';
        }
    });
    
    return isValid;
}

// Animation on Scroll (Optional)
function animateOnScroll() {
    const elements = document.querySelectorAll('.service-card, .doctor-card, .service-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s, transform 0.5s';
        observer.observe(element);
    });
}

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', animateOnScroll);