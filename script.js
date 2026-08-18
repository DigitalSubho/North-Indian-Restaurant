/**
 * The Imperial Dawat (New Delhi) - Core Interactive Script
 * Features: SPA Navigation & Routing, Menu Category Filtering,
 *           Reservation Validation, and Contact Form Validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    initNavigationRouter();
    initMenuFilter();
    initReservationForm();
    initContactForm();
    applyMinBookingDate();
});

/* ================= 1. 5-Page SPA Navigation Router ================= */
function initNavigationRouter() {
    const triggers = document.querySelectorAll('[data-page]');
    const pageViews = document.querySelectorAll('.page-view');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    function navigateTo(pageId) {
        // Switch visible page view
        pageViews.forEach(page => {
            if (page.id === `page-${pageId}`) {
                page.classList.add('active');
            } else {
                page.classList.remove('active');
            }
        });

        // Update active class on navigation links
        navLinks.forEach(link => {
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        // Close mobile dropdown menu if open
        if (navMenu && navMenu.classList.contains('show')) {
            navMenu.classList.remove('show');
        }

        // Smooth scroll to top of page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Attach listeners to all page-switching buttons & links
    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = trigger.getAttribute('data-page');
            if (targetPage) {
                window.location.hash = targetPage;
                navigateTo(targetPage);
            }
        });
    });

    // Mobile Hamburger Menu Toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show');
        });
    }

    // Handle Browser Back / Forward hash changes
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '') || 'home';
        navigateTo(hash);
    });

    // Load initial page based on URL hash
    const initialPage = window.location.hash.replace('#', '') || 'home';
    navigateTo(initialPage);
}

/* ================= 2. Complete Menu Filter Engine ================= */
function initMenuFilter() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const targetCategory = button.getAttribute('data-category');

            menuCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (targetCategory === 'all' || cardCategory === targetCategory) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

/* ================= 3. Booking Date Constraints ================= */
function applyMinBookingDate() {
    const dateInput = document.getElementById('bookingDate');
    if (dateInput) {
        // Prevent booking dates in the past
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
}

/* ================= 4. Reservation Form Validation & Processing ================= */
function initReservationForm() {
    const bookingForm = document.getElementById('reservation-form');
    const alertBox = document.getElementById('booking-confirmation-alert');
    const summaryDetails = document.getElementById('booking-summary-details');

    if (!bookingForm) return;

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        // Clear existing error states
        bookingForm.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

        const name = document.getElementById('guestName');
        const phone = document.getElementById('guestPhone');
        const email = document.getElementById('guestEmail');
        const count = document.getElementById('guestCount');
        const date = document.getElementById('bookingDate');
        const slot = document.getElementById('bookingSlot');
        const seating = document.getElementById('seatingPreference');

        // Validate Full Name
        if (!name.value.trim()) {
            showError(name, 'Please provide your full name.');
            isValid = false;
        }

        // Validate Phone (Indian 10-digit validation)
        const phoneDigits = phone.value.replace(/[\s+-]/g, '').slice(-10);
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneDigits || !phoneRegex.test(phoneDigits)) {
            showError(phone, 'Please enter a valid 10-digit mobile number.');
            isValid = false;
        }

        // Validate Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address.');
            isValid = false;
        }

        // Validate Guest Count
        if (!count.value) {
            showError(count, 'Please select the number of guests.');
            isValid = false;
        }

        // Validate Date
        if (!date.value) {
            showError(date, 'Please select your preferred date.');
            isValid = false;
        }

        // Validate Slot
        if (!slot.value) {
            showError(slot, 'Please select a dining time slot.');
            isValid = false;
        }

        if (isValid) {
            summaryDetails.innerHTML = `
                Honorable <strong>${escapeHTML(name.value)}</strong>, your table for 
                <strong>${escapeHTML(count.value)} guest(s)</strong> has been reserved for 
                <strong>${escapeHTML(date.value)}</strong> during <strong>${escapeHTML(slot.value)}</strong> 
                (${escapeHTML(seating.value)}).<br>
                A booking confirmation SMS has been dispatched to <strong>${escapeHTML(phone.value)}</strong>.
            `;
            alertBox.classList.remove('hidden');
            bookingForm.reset();
            alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

/* ================= 5. Contact Us Form Validation ================= */
function initContactForm() {
    const contactForm = document.getElementById('contact-inquiry-form');
    const successAlert = document.getElementById('contact-success-alert');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;

        contactForm.querySelectorAll('.error-msg').forEach(el => el.textContent = '');

        const name = document.getElementById('contactName');
        const email = document.getElementById('contactEmail');
        const phone = document.getElementById('contactPhone');
        const subject = document.getElementById('inquirySubject');
        const message = document.getElementById('inquiryMessage');

        // Validation Checks
        if (!name.value.trim()) {
            showError(name, 'Please enter your name.');
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address.');
            isValid = false;
        }

        const phoneDigits = phone.value.replace(/[\s+-]/g, '').slice(-10);
        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneDigits || !phoneRegex.test(phoneDigits)) {
            showError(phone, 'Please enter a valid 10-digit phone number.');
            isValid = false;
        }

        if (!subject.value) {
            showError(subject, 'Please select an inquiry subject.');
            isValid = false;
        }

        if (!message.value.trim()) {
            showError(message, 'Please write your message.');
            isValid = false;
        }

        if (isValid) {
            successAlert.classList.remove('hidden');
            contactForm.reset();
            successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

/* ================= Helper Utilities ================= */
function showError(inputElement, message) {
    const errorContainer = inputElement.parentElement.querySelector('.error-msg');
    if (errorContainer) {
        errorContainer.textContent = message;
    }
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
}