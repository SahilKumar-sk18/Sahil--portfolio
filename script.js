
// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ==========================================
// 2. TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typing-text");

const roles = [
    "Software Developer",
    "Python Programmer",
    "Problem Solver",
    "Tech Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        charIndex--;

    } else {

        charIndex++;

    }

    typingText.textContent =
        currentRole.substring(0, charIndex);

    let speed = deleting ? 45 : 90;

    if (!deleting && charIndex === currentRole.length) {

        deleting = true;

        speed = 1400;

    }

    else if (deleting && charIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

typeEffect();


// ==========================================
// 3. BACKGROUND PARTICLES
// ==========================================

const particleContainer = document.getElementById("particles");

const particleCount = 35;

for (let i = 0; i < particleCount; i++) {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (Math.random() * 12 + 8) + "s";

    particle.style.animationDelay =
        (Math.random() * 10) + "s";

    particle.style.opacity =
        Math.random() * 0.5 + 0.1;

    particleContainer.appendChild(particle);

}


// ==========================================
// 4. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ==========================================
// 5. SKILL CATEGORY FILTER
// ==========================================

const filterButtons = document.querySelectorAll(".filter-btn");

const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active from every filter

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });

        // Activate selected filter

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        // Filter skills

        skillCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                category === selectedCategory
            ) {

                card.classList.remove("hide");

            } else {

                card.classList.add("hide");

            }

        });

    });

});


// ==========================================
// 6. 3D PROJECT CARD EFFECT
// ==========================================

const projectCards = document.querySelectorAll(".project-card");

const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (canHover) {

    projectCards.forEach(card => {

        card.addEventListener("mousemove", event => {

            const rect = card.getBoundingClientRect();

            const x = event.clientX - rect.left;

            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;

            const centerY = rect.height / 2;

            const rotateX = (centerY - y) / 18;

            const rotateY = (x - centerX) / 18;

            card.style.transform =
                `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

        });


        card.addEventListener("mouseleave", () => {

            card.style.transform =
                "rotateX(0deg) rotateY(0deg) translateY(0)";

        });

    });

}


// ==========================================
// 7. CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    // Get user input

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Validate empty fields

    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please complete all fields.";

        return;

    }


    // Validate email format

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Compose email

    const receiver = "sahilkumar21571@gmail.com";

    const emailSubject = encodeURIComponent(subject);

    const emailBody = encodeURIComponent(

        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`

    );


    // Open the user's email application

    const mailtoLink =
        `mailto:${receiver}?subject=${emailSubject}&body=${emailBody}`;

    formStatus.textContent =
        "Opening your email application. Please send the prepared message.";

    window.location.href = mailtoLink;

});


// ==========================================
// 8. FOOTER YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();
