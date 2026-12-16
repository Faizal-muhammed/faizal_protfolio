// Simple vanilla JavaScript interactions for the portfolio.

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");

// Mobile navigation opens and closes with the hamburger button.
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing effect: cycles through a few honest student-role descriptions.
const typingText = document.getElementById("typingText");
const phrases = ["BCA Student", "Curious Learner", "Future Developer"];
let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function typePhrase() {
  const currentPhrase = phrases[phraseIndex];
  typingText.textContent = currentPhrase.substring(0, letterIndex);

  if (!deleting && letterIndex < currentPhrase.length) {
    letterIndex++;
    setTimeout(typePhrase, 95);
  } else if (deleting && letterIndex > 0) {
    letterIndex--;
    setTimeout(typePhrase, 45);
  } else {
    deleting = !deleting;
    if (!deleting) phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, deleting ? 1100 : 250);
  }
}
typePhrase();

// Reveal elements as they enter the screen.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Light/dark theme switch. The dark palette is the default.
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightModeOn = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightModeOn ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightModeOn ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button appears after scrolling down.
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Certificate details modal. Replace placeholder data and add a real certificate link/image.
const certificateModal = document.getElementById("certificateModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

document.querySelectorAll(".certificate-preview").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.title;
    modalDescription.textContent = button.dataset.org;
    certificateModal.hidden = false;
  });
});

function closeCertificateModal() {
  certificateModal.hidden = true;
}
modalClose.addEventListener("click", closeCertificateModal);
certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) closeCertificateModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCertificateModal();
});

// Contact form validation only. There is no backend, so this form does not send email.
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = ["name", "email", "subject", "message"].map((id) => document.getElementById(id));
  let isValid = true;

  fields.forEach((field) => {
    field.classList.remove("invalid");
    if (!field.value.trim()) {
      field.classList.add("invalid");
      isValid = false;
    }
  });

  const emailField = document.getElementById("email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("invalid");
    isValid = false;
  }

  if (!isValid) {
    formFeedback.textContent = "Please complete every field and enter a valid email address.";
    formFeedback.className = "form-feedback error";
    return;
  }

  formFeedback.textContent = "Looks good! This demo has validated your message locally, but it has not been sent. Connect a backend or form service to receive messages.";
  formFeedback.className = "form-feedback success";
  contactForm.reset();
  fields.forEach((field) => field.classList.remove("invalid"));
});

// Automatically keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
