

/* ===== SHOW MENU ===== */
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close');

// Menu show
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show');
    });
}

// Menu hidden
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show');
    });
}

/* ===== REMOVE MENU MOBILE ===== */
const navLinks = document.querySelectorAll('.nav__link');

function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show');
}
navLinks.forEach(n => n.addEventListener('click', linkAction));

/* ===== CHANGE BACKGROUND HEADER ===== */
function scrollHeader() {
    const nav = document.getElementById('header');
    if (this.scrollY >= 80) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
}
window.addEventListener('scroll', scrollHeader);

/* ===== PROPERTY FILTERING ===== */
const filterBtns = document.querySelectorAll('.filter__btn');


filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const propertyCards = document.querySelectorAll('.property__card');
        // Remove active class from all buttons
        filterBtns.forEach(button => button.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');

        const filterValue = btn.dataset.filter;

        propertyCards.forEach(card => {
            if (filterValue === 'all') {
                card.classList.remove('hide');
                card.style.display = 'block';
            } else {
                const cardCategories = card.dataset.category.split(' ');
                if (cardCategories.includes(filterValue)) {
                    card.classList.remove('hide');
                    card.style.display = 'block';
                } else {
                    card.classList.add('hide');
                    setTimeout(() => {
                        if (card.classList.contains('hide')) {
                            card.style.display = 'none';
                        }
                    }, 300);
                }
            }
        });
    });
});

/* ===== TESTIMONIALS SLIDER ===== */
const testimonialCards = document.querySelectorAll('.testimonial__card');
const prevBtn = document.querySelector('.testimonial__prev');
const nextBtn = document.querySelector('.testimonial__next');
const dots = document.querySelectorAll('.dot');

let currentSlide = 0;

function showSlide(index) {
    // Hide all testimonial cards
    testimonialCards.forEach(card => card.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    // Show current slide
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');

    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % testimonialCards.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + testimonialCards.length) % testimonialCards.length;
    showSlide(currentSlide);
}

// Event listeners
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => showSlide(index));
});

// Auto-play testimonials
setInterval(nextSlide, 5000);

/* ===== SMOOTH SCROLLING ===== */
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

/* ===== ACTIVE LINK HIGHLIGHTING ===== */
function highlightActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav__link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const headerHeight = document.querySelector('.header').offsetHeight;

        if (scrollY >= (sectionTop - headerHeight - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active-link');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active-link');
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);

/* ===== SCROLL UP BUTTON ===== */
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    if (this.scrollY >= 560) scrollUp.classList.add('show');
    else scrollUp.classList.remove('show');
}
window.addEventListener('scroll', scrollUp);

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const formEntries = Object.fromEntries(formData);

    // Simple form validation
    const inputs = this.querySelectorAll('input[required], select[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#ef4444';
            isValid = false;
        } else {
            input.style.borderColor = '#e2e8f0';
        }
    });

    if (isValid) {
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
        this.reset();
    } else {
        showNotification('Please fill in all required fields.', 'error');
    }
});

/* ===== NOTIFICATION SYSTEM ===== */
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.innerHTML = `
        <div class="notification__content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification__close">
            <i class="fas fa-times"></i>
        </button>
    `;


    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 0.5rem;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
        z-index: 1001;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        max-width: 400px;
        animation: slideInRight 0.3s ease-out;
    `;

    // Add to document
    document.body.appendChild(notification);

    // Close functionality
    const closeBtn = notification.querySelector('.notification__close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });

    // Auto-close after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }
    }, 5000);
}

/* ===== SCROLL ANIMATIONS ===== */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function () {
    const animateElements = document.querySelectorAll('.property__card, .service__card, .testimonial__card, .stat__item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        observer.observe(el);
    });
});

/* ===== PROPERTY FAVORITES ===== */
const favoriteButtons = document.querySelectorAll('.property__favorite');

favoriteButtons.forEach(btn => {
    btn.addEventListener('click', function () {
        const icon = this.querySelector('i');
        if (icon.classList.contains('far')) {
            icon.classList.remove('far');
            icon.classList.add('fas');
            this.style.background = '#ef4444';
            this.style.color = 'white';
            showNotification('Property added to favorites!', 'success');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
            this.style.background = 'rgba(255, 255, 255, 0.9)';
            this.style.color = 'inherit';
            showNotification('Property removed from favorites!', 'success');
        }
    });
});


/* ===== SEARCH FUNCTIONALITY ===== */
const searchButton = document.querySelector('.search__button');
const searchInput = document.querySelector('.search__input');
const searchSelects = document.querySelectorAll('.search__select');

searchButton.addEventListener('click', function () {
    const propertyCards = document.querySelectorAll('.property__card'); // scoped here
    const location = searchInput.value.toLowerCase();
    const propertyType = searchSelects[0].value.toLowerCase();
    const priceRange = searchSelects[1].value;

    let resultsFound = 0;

    propertyCards.forEach(card => {
        const cardLocation = card.querySelector('.property__location').textContent.toLowerCase();
        const cardCategory = card.dataset.category.toLowerCase();
        const cardPriceText = card.querySelector('.property__price').textContent;

        // Convert price text into number
        let cardPrice = parseInt(cardPriceText.replace(/[^0-9]/g, '')) || 0;

        // Filters
        const matchLocation = !location || cardLocation.includes(location);
        const matchType = propertyType === "property type" || cardCategory.includes(propertyType);
        const matchPrice =
            priceRange === "Price Range" ||
            (priceRange === "Under $300K" && cardPrice < 300000) ||
            (priceRange === "$300K - $500K" && cardPrice >= 300000 && cardPrice <= 500000) ||
            (priceRange === "$500K - $1M" && cardPrice > 500000 && cardPrice <= 1000000) ||
            (priceRange === "Over $1M" && cardPrice > 1000000);

        if (matchLocation && matchType && matchPrice) {
            card.style.display = "block";
            resultsFound++;
        } else {
            card.style.display = "none";
        }
    });

    if (resultsFound > 0) {
        showNotification(`Found ${resultsFound} matching properties!`, 'success');
    } else {
        showNotification('No matching properties found.', 'error');
    }
});



/* ===== PARALLAX EFFECT FOR HERO ===== */
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

/* ===== LOADING ANIMATION ===== */
window.addEventListener('load', function () {
    const loader = document.createElement('div');
    loader.innerHTML = `
        <div style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 9999;
            opacity: 1;
            transition: opacity 0.5s ease;
        ">
            <div style="
                width: 50px;
                height: 50px;
                border: 3px solid #f3f3f3;
                border-top: 3px solid #1e3a8a;
                border-radius: 50%;
                animation: spin 1s linear infinite;
            "></div>
        </div>
        <style>
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        </style>
    `;

    document.body.appendChild(loader);

    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 500);
    }, 1000);
});

/* ===== TYPEWRITER EFFECT FOR HERO TITLE ===== */
function typeWriterEffect() {
    const heroTitle = document.querySelector('.hero__title');
    const accent = document.querySelector('.hero__title-accent');

    if (heroTitle && accent) {
        // Grab texts separately
        const normalText = "Find Your ";
        const accentText = "Dream Home";

        heroTitle.innerHTML = '';
        heroTitle.style.borderRight = '2px solid #f59e0b';

        let i = 0;
        let j = 0;

        function typeWriterNormal() {
            if (i < normalText.length) {
                heroTitle.innerHTML += normalText.charAt(i);
                i++;
                setTimeout(typeWriterNormal, 100);
            } else {
                // After normal text, create span for accent
                const span = document.createElement("span");
                span.classList.add("hero__title-accent");
                heroTitle.appendChild(span);
                typeWriterAccent(span);
            }
        }

        function typeWriterAccent(span) {
            if (j < accentText.length) {
                span.innerHTML += accentText.charAt(j);
                j++;
                setTimeout(() => typeWriterAccent(span), 100);
            } else {
                heroTitle.style.borderRight = 'none';
            }
        }

        setTimeout(typeWriterNormal, 1000);
    }
}


// Initialize typewriter effect after loading
window.addEventListener('load', function () {
    setTimeout(typeWriterEffect, 2500);
});

