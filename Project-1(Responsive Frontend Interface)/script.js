/* ==========================================================================
   Arché Studio — interactivity
   Vanilla JS only. No frameworks, no build step.
   ========================================================================== */
(function () {
  "use strict";

  /* ---- Mobile nav toggle ---- */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  navToggle.addEventListener("click", function () {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu after a link is tapped
  siteNav.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && siteNav.classList.contains("is-open")) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---- Header shadow on scroll ---- */
  const header = document.getElementById("siteHeader");
  const onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Project filter (simple client-side state) ---- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const filterStatus = document.getElementById("filterStatus");

  let activeFilter = "all";

  function applyFilter() {
    let visibleCount = 0;
    projectCards.forEach(function (card) {
      const matches = activeFilter === "all" || card.dataset.category === activeFilter;
      card.classList.toggle("is-hidden", !matches);
      if (matches) visibleCount++;
    });
    const label = activeFilter === "all" ? "all" : activeFilter;
    filterStatus.textContent = "Showing " + label + " (" + visibleCount + " project" + (visibleCount === 1 ? "" : "s") + ")";
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      activeFilter = btn.dataset.filter;
      applyFilter();
    });
  });

  /* ---- Contact form: lightweight client-side validation ---- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const fields = {
    name: { el: document.getElementById("name"), error: document.getElementById("nameError") },
    email: { el: document.getElementById("email"), error: document.getElementById("emailError") },
    message: { el: document.getElementById("message"), error: document.getElementById("messageError") }
  };

  function validateField(key) {
    const { el, error } = fields[key];
    el.dataset.touched = "true";
    let message = "";

    if (el.validity.valueMissing) {
      message = "This field is required.";
    } else if (key === "email" && el.validity.typeMismatch) {
      message = "Enter a valid email address.";
    } else if (key === "message" && el.value.trim().length < 10) {
      message = "Tell us a little more (10+ characters).";
    }

    error.textContent = message;
    return message === "";
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].el.addEventListener("blur", function () { validateField(key); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const results = Object.keys(fields).map(validateField);
    const isValid = results.every(Boolean);

    if (!isValid) {
      formStatus.textContent = "Please fix the highlighted fields.";
      formStatus.classList.remove("is-success");
      return;
    }

    formStatus.textContent = "Thanks — your message has been sent.";
    formStatus.classList.add("is-success");
    form.reset();
    Object.keys(fields).forEach(function (key) { fields[key].el.dataset.touched = "false"; });
  });

  /* ---- Footer year ---- */
  document.getElementById("year").textContent = new Date().getFullYear();
})();
