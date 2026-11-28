// =============================================================
// main.js - all the JavaScript of the portfolio
// 1. Footer year
// 2. Light / dark theme
// 3. Mobile menu
// 4. Highlight the current section in the menu
// 5. Scroll progress bar
// 6. Scroll reveal (elements appear when you scroll)
// 7. Image fallback (placeholder when an image file is missing)
// 8. Contact form validation
// =============================================================

// ---------- 1. Footer year ----------
// The year updates automatically, no need to edit it every January.
const yearElement = document.getElementById("current-year");
yearElement.textContent = new Date().getFullYear();

// ---------- 2. Light / dark theme ----------
// The theme is first chosen by the small script in <head> of index.html.
// Here we only handle the button.
const themeButton = document.getElementById("theme-toggle");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  if (theme === "dark") {
    themeButton.setAttribute("aria-label", "Switch to light theme");
  } else {
    themeButton.setAttribute("aria-label", "Switch to dark theme");
  }
}

// Show the right button label when the page loads
applyTheme(document.documentElement.getAttribute("data-theme"));

themeButton.addEventListener("click", function () {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  // Smooth cross-fade when the browser supports it (modern browsers)
  if (document.startViewTransition && !prefersReducedMotion) {
    document.startViewTransition(function () {
      applyTheme(newTheme);
    });
  } else {
    applyTheme(newTheme);
  }

  // Remember the choice for the next visit
  try {
    localStorage.setItem("theme", newTheme);
  } catch (error) {
    // Storage blocked: the theme just won't be remembered
  }
});

// ---------- 3. Mobile menu ----------
const menuButton = document.getElementById("menu-toggle");
const mainNav = document.getElementById("main-nav");
const navLinks = document.querySelectorAll(".nav-link");

function openMenu() {
  mainNav.classList.add("main-nav--open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close menu");
}

function closeMenu() {
  mainNav.classList.remove("main-nav--open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open menu");
}

menuButton.addEventListener("click", function () {
  if (mainNav.classList.contains("main-nav--open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

// Close the menu after a click on a link
navLinks.forEach(function (link) {
  link.addEventListener("click", closeMenu);
});

// Close the menu with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// ---------- 4. Highlight the current section in the menu ----------
const sections = document.querySelectorAll("main section[id]");

function highlightCurrentSection() {
  let currentId = "home";

  sections.forEach(function (section) {
    // A section is "current" once its top passes 40% of the screen height
    if (section.getBoundingClientRect().top <= window.innerHeight * 0.4) {
      currentId = section.id;
    }
  });

  navLinks.forEach(function (link) {
    if (link.getAttribute("href") === "#" + currentId) {
      link.classList.add("nav-link--active");
      link.setAttribute("aria-current", "true");
    } else {
      link.classList.remove("nav-link--active");
      link.removeAttribute("aria-current");
    }
  });
}

// ---------- 5. Scroll progress bar ----------
const progressBar = document.getElementById("scroll-progress");

function updateProgressBar() {
  const scrolled = window.scrollY;
  const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = totalHeight > 0 ? (scrolled / totalHeight) * 100 : 0;

  progressBar.style.width = percent + "%";
}

// Both functions run every time the user scrolls
window.addEventListener("scroll", function () {
  highlightCurrentSection();
  updateProgressBar();
});

highlightCurrentSection();
updateProgressBar();

// ---------- 6. Scroll reveal ----------
// Elements with the class "reveal" are hidden by the CSS.
// We add "reveal--visible" the first time they enter the screen.
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target); // only once
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach(function (item) {
    observer.observe(item);
  });
} else {
  // Old browser: show everything immediately
  revealItems.forEach(function (item) {
    item.classList.add("reveal--visible");
  });
}

// ---------- 7. Image fallback ----------
// Images with the "data-fallback" attribute are followed by a placeholder.
// If the image file does not exist, we hide the image and show the placeholder.
const fallbackImages = document.querySelectorAll("img[data-fallback]");

function showPlaceholder(image) {
  image.hidden = true;
  image.nextElementSibling.hidden = false;
}

fallbackImages.forEach(function (image) {
  image.addEventListener("error", function () {
    showPlaceholder(image);
  });

  // The error may already have happened before this script ran
  if (image.complete && image.naturalWidth === 0) {
    showPlaceholder(image);
  }
});

// ---------- 8. Contact form validation ----------
const form = document.getElementById("contact-form");
const successMessage = document.getElementById("form-success");

// Show (or clear) the error message under a field.
// Pass an empty text "" to clear the error.
function setError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorText = document.getElementById(fieldId + "-error");

  errorText.textContent = message;

  if (message) {
    input.setAttribute("aria-invalid", "true");
  } else {
    input.removeAttribute("aria-invalid");
  }
}

// Each check returns true when the field is valid.
function checkName(value) {
  if (value.length < 2) {
    setError("name", "Please enter your name (at least 2 characters).");
    return false;
  }
  setError("name", "");
  return true;
}

function checkEmail(value) {
  // Simple check: something@something.something
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(value)) {
    setError("email", "Please enter a valid email address.");
    return false;
  }
  setError("email", "");
  return true;
}

function checkSubject(value) {
  if (value.length < 3) {
    setError("subject", "Please enter a subject (at least 3 characters).");
    return false;
  }
  setError("subject", "");
  return true;
}

function checkMessage(value) {
  if (value.length < 10) {
    setError("message", "Please write a message (at least 10 characters).");
    return false;
  }
  setError("message", "");
  return true;
}

form.addEventListener("submit", function (event) {
  // Stop the browser from reloading the page
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  // Run every check (we want to see all the errors at once)
  const nameOk = checkName(name);
  const emailOk = checkEmail(email);
  const subjectOk = checkSubject(subject);
  const messageOk = checkMessage(message);

  if (nameOk && emailOk && subjectOk && messageOk) {
    successMessage.hidden = false;

    // IMPORTANT: nothing is sent here. To receive real messages, connect a
    // service such as Formspree or EmailJS and send the values to it.
    // The README explains how.
  } else {
    successMessage.hidden = true;
  }
});

// Remove the error of a field as soon as the user starts typing again
["name", "email", "subject", "message"].forEach(function (fieldId) {
  document.getElementById(fieldId).addEventListener("input", function () {
    setError(fieldId, "");
    successMessage.hidden = true;
  });
});

