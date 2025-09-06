// DOM Elements
const navLinks = document.querySelectorAll('.nav-link');
const sidebarItems = document.querySelectorAll('.sidebar-item');
const sections = document.querySelectorAll('.section');
const contactForm = document.getElementById('contactForm');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    // Set initial active section
    showSection('home');
    
    // Add event listeners for navigation
    setupNavigation();
    
    // Setup contact form
    setupContactForm();
    
    // Add smooth scrolling and animations
    addAnimations();
});

// Navigation functionality
function setupNavigation() {
    // Navigation bar links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            updateActiveStates(this, navLinks);
        });
    });
    
    // Sidebar navigation
    sidebarItems.forEach(item => {
        item.addEventListener('click', function() {
            const sectionId = this.getAttribute('data-section');
            showSection(sectionId);
            updateActiveStates(this, sidebarItems);
            
            // Also update nav links
            const correspondingNavLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
            if (correspondingNavLink) {
                updateActiveStates(correspondingNavLink, navLinks);
            }
        });
    });
}

// Show specific section
function showSection(sectionId) {
    // Hide all sections
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show target section
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        
        // Add entrance animation
        targetSection.style.opacity = '0';
        targetSection.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            targetSection.style.transition = 'all 0.5s ease';
            targetSection.style.opacity = '1';
            targetSection.style.transform = 'translateY(0)';
        }, 50);
    }
}

// Update active states for navigation elements
function updateActiveStates(activeElement, allElements) {
    allElements.forEach(element => {
        element.classList.remove('active');
    });
    activeElement.classList.add('active');
}

// Contact form functionality
function setupContactForm() {
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Validate form
        if (validateForm(data)) {
            // Simulate form submission
            submitForm(data);
        }
    });
    
    // Add real-time validation
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

// Form validation
function validateForm(data) {
    let isValid = true;
    const errors = {};
    
    // Name validation
    if (!data.name || data.name.trim().length < 2) {
        errors.name = 'El nombre debe tener al menos 2 caracteres';
        isValid = false;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email || !emailRegex.test(data.email)) {
        errors.email = 'Por favor ingresa un correo electrónico válido';
        isValid = false;
    }
    
    // Phone validation
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
    if (!data.phone || !phoneRegex.test(data.phone)) {
        errors.phone = 'Por favor ingresa un número de teléfono válido';
        isValid = false;
    }
    
    // Subject validation
    if (!data.subject) {
        errors.subject = 'Por favor selecciona un asunto';
        isValid = false;
    }
    
    // Message validation
    if (!data.message || data.message.trim().length < 10) {
        errors.message = 'El mensaje debe tener al menos 10 caracteres';
        isValid = false;
    }
    
    // Display errors
    displayFormErrors(errors);
    
    return isValid;
}

// Validate individual field
function validateField(field) {
    const value = field.value.trim();
    let error = '';
    
    switch (field.name) {
        case 'name':
            if (value.length < 2) {
                error = 'El nombre debe tener al menos 2 caracteres';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                error = 'Por favor ingresa un correo electrónico válido';
            }
            break;
        case 'phone':
            const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
            if (!phoneRegex.test(value)) {
                error = 'Por favor ingresa un número de teléfono válido';
            }
            break;
        case 'message':
            if (value.length < 10) {
                error = 'El mensaje debe tener al menos 10 caracteres';
            }
            break;
    }
    
    if (error) {
        showFieldError(field, error);
    } else {
        clearFieldError(field);
    }
}

// Display form errors
function displayFormErrors(errors) {
    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => error.remove());
    
    // Show new errors
    Object.keys(errors).forEach(fieldName => {
        const field = document.querySelector(`[name="${fieldName}"]`);
        if (field) {
            showFieldError(field, errors[fieldName]);
        }
    });
}

// Show field error
function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = '#e74c3c';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

// Clear field error
function clearFieldError(field) {
    field.style.borderColor = '#ddd';
    
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
}

// Submit form (simulation)
function submitForm(data) {
    const submitBtn = contactForm.querySelector('.submit-btn');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
    submitBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showNotification('¡Mensaje enviado exitosamente! Te contactaremos pronto.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Clear any remaining errors
        document.querySelectorAll('.error-message').forEach(error => error.remove());
        document.querySelectorAll('input, select, textarea').forEach(field => {
            field.style.borderColor = '#ddd';
        });
        
    }, 2000);
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notif => notif.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div style="
            position: fixed;
            top: 120px;
            right: 20px;
            background: ${type === 'success' ? '#2ecc71' : type === 'error' ? '#e74c3c' : '#3498db'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 300px;
        ">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            ${message}
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// Add animations and effects
function addAnimations() {
    // Add CSS for notifications
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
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
            
            .service-card {
                transition: all 0.3s ease;
            }
            
            .service-card:hover {
                transform: translateY(-10px) scale(1.02);
            }
        `;
        document.head.appendChild(style);
    }
    
    // Add hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add scroll animations for sections
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeIn 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observe all sections
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Utility function to handle responsive navigation
function handleResponsiveNav() {
    const navbar = document.querySelector('.navbar');
    const sidebar = document.querySelector('.sidebar');
    
    if (window.innerWidth <= 768) {
        // Mobile behavior
        navbar.style.position = 'fixed';
        sidebar.style.position = 'fixed';
        sidebar.style.bottom = '0';
        sidebar.style.width = '100%';
        sidebar.style.height = 'auto';
    } else {
        // Desktop behavior
        navbar.style.position = 'fixed';
        sidebar.style.position = 'static';
        sidebar.style.width = '250px';
        sidebar.style.height = 'auto';
    }
}

// Handle window resize
window.addEventListener('resize', handleResponsiveNav);

// Initialize responsive behavior
handleResponsiveNav();

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close any open modals or notifications
        document.querySelectorAll('.notification').forEach(notif => notif.remove());
    }
    
    // Arrow key navigation between sections
    if (e.altKey) {
        const currentSection = document.querySelector('.section.active');
        const allSections = Array.from(sections);
        const currentIndex = allSections.indexOf(currentSection);
        
        if (e.key === 'ArrowRight' && currentIndex < allSections.length - 1) {
            const nextSection = allSections[currentIndex + 1];
            showSection(nextSection.id);
            updateNavigationStates(nextSection.id);
        } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
            const prevSection = allSections[currentIndex - 1];
            showSection(prevSection.id);
            updateNavigationStates(prevSection.id);
        }
    }
});

// Update both navigation and sidebar states
function updateNavigationStates(sectionId) {
    // Update nav links
    const navLink = document.querySelector(`.nav-link[data-section="${sectionId}"]`);
    if (navLink) {
        updateActiveStates(navLink, navLinks);
    }
    
    // Update sidebar items
    const sidebarItem = document.querySelector(`.sidebar-item[data-section="${sectionId}"]`);
    if (sidebarItem) {
        updateActiveStates(sidebarItem, sidebarItems);
    }
}
