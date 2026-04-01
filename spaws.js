const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

document.querySelectorAll('.faq-btn').forEach(button => {
    button.addEventListener('click', () => {
        const item = button.parentElement;
        const isActive = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(faqItem => {
            faqItem.classList.remove('active');
        });

        if (!isActive) {
            item.classList.add('active');
        }
    });
});

const daycareToggle = document.getElementById('daycareToggle');
const daycareForm = document.getElementById('daycareForm');

if (daycareToggle && daycareForm) {
    daycareToggle.addEventListener('click', () => {
        if (daycareForm.style.display === 'block') {
            daycareForm.style.display = 'none';
        } else {
            daycareForm.style.display = 'block';
        }
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            navLinks.classList.remove('show');
        }
    });
});
function setupBookingForm() {
    const bookingForm = document.getElementById('bookingForm');
    const bookingMessage = document.getElementById('bookingMessage');

    if (!bookingForm || !bookingMessage) return;

    bookingForm.addEventListener('submit', event => {
        event.preventDefault();

        const ownerName = document.getElementById('ownerName').value.trim();
        const dogName = document.getElementById('dogName').value.trim();
        const serviceType = document.getElementById('serviceType').value;
        const appointmentDate = document.getElementById('appointmentDate').value;

        if (!ownerName || !dogName || !serviceType || !appointmentDate) {
            bookingMessage.textContent = 'Please complete all required fields before submitting.';
            return;
        }

        bookingMessage.textContent = `Thanks, ${ownerName}. Your request for ${dogName} has been recorded for ${serviceType}.`;
        bookingForm.reset();
    });
}

function setFooterYear() {
    const currentYear = new Date().getFullYear();
    const footers = document.querySelectorAll('.footer-bottom p');
    footers.forEach(footer => {
        footer.textContent = footer.textContent.replace(/\d{4}/, currentYear);
    });
}

// Initialize all interactive features
setupBookingForm();
setFooterYear();