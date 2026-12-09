document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = document.querySelectorAll(".nav-link");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // Theme initialization and toggle
  const savedTheme = localStorage.getItem("portfolio-theme") || "light";
  applyTheme(savedTheme);

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  themeToggle?.addEventListener("click", () => {
    const nextTheme =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });

  // Mobile navigation drawer toggle
  menuToggle?.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinksContainer.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // Active nav highlighting on scroll
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${id}`
          );
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((section) => observer.observe(section));

  // Project category filter
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-filter");
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Contact form validation and feedback
  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const messageInput = document.getElementById("senderMessage");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formFeedback.className = "form-feedback";

    if (name.length < 2) {
      formFeedback.textContent = "Please enter your name (at least 2 characters).";
      formFeedback.classList.add("error");
      nameInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      formFeedback.textContent = "Please enter a valid email address.";
      formFeedback.classList.add("error");
      emailInput.focus();
      return;
    }

    if (message.length < 10) {
      formFeedback.textContent = "Please write a message of at least 10 characters.";
      formFeedback.classList.add("error");
      messageInput.focus();
      return;
    }

    formFeedback.textContent = `Thank you, ${name}! Your message has been validated and prepared.`;
    formFeedback.classList.add("success");
    contactForm.reset();
  });
});
