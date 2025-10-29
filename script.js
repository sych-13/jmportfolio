// ===== ACCESSIBILITY: Keyboard focus outline =====
(function () {
  function handleFirstTab(e) {
    if (e.key === "Tab") {
      document.body.classList.add("user-is-tabbing");
      window.removeEventListener("keydown", handleFirstTab);
    }
  }
  window.addEventListener("keydown", handleFirstTab);
})();

// ===== NAVIGATION: Highlight active link on scroll =====
const sections = document.querySelectorAll("main section");
const navLinks = document.querySelectorAll(".primary-nav a");

function highlightNav() {
  let current = "";
  const scrollPos = window.scrollY + 150; // offset for smoother switching

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;

    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  // Special case: if scrolled to bottom, force "contact" active
  if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
    current = "contact";
  }

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
}

// Debounce scroll for performance
let scrollTimeout;
window.addEventListener("scroll", () => {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(highlightNav, 50);
});

// ===== SMOOTH SCROLL (fallback for browsers) =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== CONTACT FORM VALIDATION =====
const form = document.querySelector(".contact-form");
if (form) {
  form.addEventListener("submit", (e) => {
    const email = form.querySelector("#email");
    const message = form.querySelector("#message");

    // Simple regex for email validation
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/i;

    if (!emailPattern.test(email.value) || message.value.trim().length < 5) {
      e.preventDefault();
      alert("Please enter a valid email and a message of at least 5 characters.");
    }
  });
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".section").forEach((sec) => observer.observe(sec));

// ===== MOBILE NAV TOGGLE =====
const nav = document.querySelector(".primary-nav");
const navToggle = document.querySelector(".nav-toggle");

if (nav && navToggle) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    navToggle.classList.toggle("open");
  });

  // Close nav when a link is clicked (mobile UX improvement)
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
        navToggle.classList.remove("open");
      }
    });
  });
}