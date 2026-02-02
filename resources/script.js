/* ========== DOM ELEMENTS ========== */
const header = document.querySelector("header");
const first_skill = document.querySelector(".skill:first-child");
const sk_counters = document.querySelectorAll(".counter span");
const progress_bars = document.querySelectorAll(".skills svg circle");

const ml_section = document.querySelector(".milestone");
const ml_counter = document.querySelectorAll(".number span");

const name_input = document.getElementById('name-field');
const email_input = document.getElementById('email-field');
const message_input = document.getElementById('msg-field');

const contactme_form = document.getElementById('form-contact');
const error_element = document.getElementById('error-field');

const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');
const closeMenu = document.getElementById('close-menu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

/* ========== STATE VARIABLES ========== */
let skillsPlayed = false;
let mlPlayed = false;

/* ========== STICKY NAVIGATION BAR ========== */
function stickyNavbar() {
    header.classList.toggle("scrolled", window.pageYOffset > 0);
}

stickyNavbar();
window.addEventListener("scroll", stickyNavbar);

/* ========== MOBILE MENU TOGGLE ========== */
function openMobileMenu() {
    mobileMenu.classList.add('active');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
    mobileMenu.classList.remove('active');
    hamburger.classList.remove('active');
    document.body.style.overflow = '';
}

if (hamburger) {
    hamburger.addEventListener('click', () => {
        if (mobileMenu.classList.contains('active')) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });
}

if (closeMenu) {
    closeMenu.addEventListener('click', closeMobileMenu);
}

mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

mobileMenu.addEventListener('click', (e) => {
    if (e.target === mobileMenu) {
        closeMobileMenu();
    }
});

/* ========== SCROLL REVEAL ANIMATION ========== */
let sr = ScrollReveal({
    duration: 2500,
    distance: "60px"
});

sr.reveal('.showcase-info', { delay: 200 });
sr.reveal('.showcase-image', { origin: "top", delay: 250 });

/* ========== NAVIGATION LINK HIGHLIGHTING ========== */
function updateActiveLink() {
    let current = "";
    let maxOffset = -Infinity;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const triggerPoint = sectionTop - sectionHeight / 3;
        
        if (pageYOffset >= triggerPoint && triggerPoint > maxOffset) {
            const id = section.getAttribute("id");
            if (id) {
                current = id;
                maxOffset = triggerPoint;
            }
        }
    });

    document.querySelectorAll("div[id]").forEach(div => {
        const divTop = div.offsetTop;
        const triggerPoint = divTop - 200;
        
        if (pageYOffset >= triggerPoint && triggerPoint > maxOffset) {
            current = div.getAttribute("id");
            maxOffset = triggerPoint;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);

navLinks.forEach(link => {
    link.addEventListener("mouseenter", () => {
        navLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });

    link.addEventListener("mouseleave", () => {
        updateActiveLink();
    });
});

/* ========== SKILLS COUNTER ========== */
function hasReached(el) {
    let topPosition = el.getBoundingClientRect().top;
    return window.innerHeight >= topPosition + el.offsetHeight;
}

function updateCount(num, maxNum) {
    let currentNum = +num.innerText;

    if (currentNum < maxNum) {
        num.innerText = currentNum + 1;
        setTimeout(() => {
            updateCount(num, maxNum);
        }, 12);
    }
}

function skillsCounter() {
    if (!hasReached(first_skill)) return;

    skillsPlayed = true;

    sk_counters.forEach((counter, i) => {
        let target = +counter.dataset.target;
        let strokeValue = 427 - 427 * (target / 100);

        progress_bars[i].style.setProperty("--target", strokeValue);
        setTimeout(() => {
            updateCount(counter, target);
        }, 400);
    });

    progress_bars.forEach((p) => (p.style.animation = "progress 2s ease-in-out forwards"));
}

/* ========== MILESTONE COUNTER ========== */
function mlCounter() {
    if (!hasReached(first_skill)) return;

    mlPlayed = true;

    ml_counter.forEach((counter, i) => {
        let target = +counter.dataset.target;

        setTimeout(() => {
            updateCount(counter, target);
        }, 400);
    });
}

/* ========== SCROLL EVENT LISTENERS ========== */
window.addEventListener("scroll", () => {
    if (!skillsPlayed) skillsCounter();
    if (!mlPlayed) mlCounter();
});

/* ========== CONTACT FORM VALIDATION ========== */
contactme_form.addEventListener('submit', (e) => {
    let error_messages = [];
    
    if (name_input.value === '' || name_input.value == null) {
        error_messages.push('Name is required');
    }

    if (email_input.value === '' || email_input.value == null) {
        error_messages.push('Email is required');
    }

    if (message_input.value === '' || message_input.value == null) {
        error_messages.push('Message is required.');
    }

    if (error_messages.length > 0) {
        e.preventDefault();
        error_element.innerHTML = error_messages.join('. ');
    } else {
        alert('Message sent successfully.');
    }
});
