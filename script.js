// Toggle mobile menu (hamburger)
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

// Activate nav links on scroll (highlight current)
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links li a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 160;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        if (href && href.includes(current)) {
            link.classList.add("active");
        }
    });
});

// Scroll Reveal for elements with .reveal
function reveal() {
    const reveals = document.querySelectorAll(".reveal");
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const elementTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 140;
        if (elementTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);

// Scroll-to-top button
const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
    if (!scrollBtn) return;
    if (window.scrollY > 350) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});
if (scrollBtn) {
    scrollBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// Simple contact form validation (used in your form onsubmit)
function validateForm() {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");
    const formMsg = document.getElementById("form-msg");

    // simple checks
    if (!name || !email || !message || !formMsg) return false;

    const emailVal = email.value.trim();
    const nameVal = name.value.trim();
    const msgVal = message.value.trim();

    // reset styles
    [name, email, message].forEach(el => el.classList.remove("input-error"));

    if (nameVal.length < 2) {
        formMsg.textContent = "Please enter your name (min 2 characters).";
        name.classList.add("input-error");
        name.focus();
        return false;
    }

    // basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
        formMsg.textContent = "Please enter a valid email address.";
        email.classList.add("input-error");
        email.focus();
        return false;
    }

    if (msgVal.length < 8) {
        formMsg.textContent = "Message is too short — type at least 8 characters.";
        message.classList.add("input-error");
        message.focus();
        return false;
    }

    // success
    formMsg.style.color = "#ffffff";
    formMsg.textContent = "Message sent! Thank you — I'll reply soon.";
    // reset fields after a short delay to simulate submission
    setTimeout(() => {
        name.value = "";
        email.value = "";
        message.value = "";
        formMsg.textContent = "";
    }, 2000);

    return false; // prevent actual form submit (since no backend)
}

// Small helper: close mobile nav when link clicked (for better UX)
document.addEventListener("click", (e) => {
    const nav = document.getElementById("navLinks");
    if (!nav) return;
    if (e.target.matches(".nav-links a")) {
        nav.classList.remove("active");
    }
});
function nextSlide(btn) {
    const card = btn.closest('.project-card');
    const images = card.querySelectorAll('.project-images img');

    let index = [...images].findIndex(img => img.classList.contains('active'));
    images[index].classList.remove('active');

    index = (index + 1) % images.length;
    images[index].classList.add('active');
}

function prevSlide(btn) {
    const card = btn.closest('.project-card');
    const images = card.querySelectorAll('.project-images img');

    let index = [...images].findIndex(img => img.classList.contains('active'));
    images[index].classList.remove('active');

    index = (index - 1 + images.length) % images.length;
    images[index].classList.add('active');
}