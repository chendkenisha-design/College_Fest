// --- Navigation & Scroll Effects ---
const navbar = document.getElementById('navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

// Change navbar background on scroll
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.add('scrolled'); // keep on small scroll
        if(window.scrollY === 0) navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// --- Modal & Form Logic ---
const modal = document.getElementById('registrationModal');
const form = document.getElementById('registrationForm');
const successMessage = document.getElementById('successMessage');
const eventNameSelect = document.getElementById('eventName');
const submitBtn = document.getElementById('submitBtn');

// Open Modal and optionally select an event
function openRegistrationModal(eventTitle = '') {
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    
    // Reset Form state on open
    form.classList.remove('hidden');
    successMessage.classList.add('hidden');
    form.reset();
    
    // Auto-select event if passed
    if (eventTitle) {
        // Look for matching option and select it
        for (let i = 0; i < eventNameSelect.options.length; i++) {
            if (eventNameSelect.options[i].value === eventTitle) {
                eventNameSelect.selectedIndex = i;
                break;
            }
        }
    }
}

// Close Modal
function closeRegistrationModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Restore background scrolling
    
    // Allow animation to finish before resetting mostly
    setTimeout(() => {
        form.reset();
        form.classList.remove('hidden');
        successMessage.classList.add('hidden');
        submitBtn.innerHTML = 'Submit Registration';
        submitBtn.disabled = false;
    }, 300);
}

// Close modal when clicking outside of modal-content
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeRegistrationModal();
    }
});

// --- Form Validation & Submission ---
function handleRegistration(e) {
    e.preventDefault(); // Prevent page reload

    // Basic fields extraction
    const name = document.getElementById('studentName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    
    // Simple custom validation example
    if(name.length < 3) {
        alert("Please enter a valid full name.");
        return;
    }

    if(phone.length !== 10) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    // Changing button state to show loading
    submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    // Simulate API call delay
    setTimeout(() => {
        // Hide form and show success message
        form.classList.add('hidden');
        successMessage.classList.remove('hidden');
        
        // Console log data for 'understanding / backend integration'
        console.log("--- Registration Data Submitted ---");
        console.log("Name:", name);
        console.log("College:", document.getElementById('collegeName').value);
        console.log("Branch:", document.getElementById('branch').value);
        console.log("Year:", document.getElementById('year').value);
        console.log("Email:", email);
        console.log("Phone:", phone);
        console.log("Event:", eventNameSelect.value);
        console.log("-----------------------------------");
        
    }, 1500);
}
