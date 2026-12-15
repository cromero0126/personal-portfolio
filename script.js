"use strict";

/* ========================================
   1. MOBILE NAVIGATION MENU
======================================== */

function initNavigationMenu() {
  const nav = document.querySelector(".site-nav");
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("navigation-links");

  if (!nav || !menuToggle || !navLinks) {
    return;
  }

  // This breakpoint must match the navigation breakpoint in style.css
  const mobileQuery = window.matchMedia("(max-width: 768px)");

  // Open or close the menu and keep the toggle button state in sync
  function setMenuOpen(isOpen) {
    navLinks.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  function isMenuOpen() {
    return navLinks.classList.contains("is-open");
  }

  // Toggle the menu when the hamburger button is clicked
  menuToggle.addEventListener("click", function () {
    setMenuOpen(!isMenuOpen());
  });

  // Close the menu after a navigation link is clicked
  navLinks.addEventListener("click", function (event) {
    if (event.target.closest(".nav-link")) {
      setMenuOpen(false);
    }
  });

  // Close the menu when clicking anywhere outside the navigation
  document.addEventListener("click", function (event) {
    if (isMenuOpen() && !nav.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  // Close the menu with Escape and return focus to the toggle button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Close the menu when keyboard focus moves to an element outside the navigation
  nav.addEventListener("focusout", function (event) {
    const focusMovedOutside = event.relatedTarget && !nav.contains(event.relatedTarget);

    if (focusMovedOutside) {
      setMenuOpen(false);
    }
  });

  // Reset the menu when the window grows past the mobile breakpoint
  mobileQuery.addEventListener("change", function (event) {
    if (!event.matches) {
      setMenuOpen(false);
    }
  });
}


/* ========================================
   2. RECOMMENDATION FORM
======================================== */

function initRecommendationForm() {
  const form = document.getElementById("recommendation-form");
  const nameInput = document.getElementById("recommendation-name");
  const messageInput = document.getElementById("recommendation-message");
  const errorMessage = document.getElementById("recommendation-error");
  const recommendationsGrid = document.getElementById("recommendations-grid");
  const confirmationDialog = document.getElementById("confirmation-dialog");

  if (!form || !nameInput || !messageInput || !errorMessage || !recommendationsGrid || !confirmationDialog) {
    return;
  }

  // Track the newest card so it can be brought into view after the dialog closes
  let newestCard = null;

  // Show or hide the validation error and mark the textarea as invalid for assistive technology
  function setMessageError(hasError) {
    errorMessage.hidden = !hasError;

    if (hasError) {
      messageInput.setAttribute("aria-invalid", "true");
    } else {
      messageInput.removeAttribute("aria-invalid");
    }
  }

  // Build a recommendation card from the submitted text
  function createRecommendation(message, author) {
    const card = document.createElement("figure");
    card.className = "recommendation card is-submitted";

    // Using textContent keeps submitted text from being parsed as HTML
    const quote = document.createElement("blockquote");
    quote.className = "recommendation-text";
    quote.textContent = message;
    card.appendChild(quote);

    // Add the author only when a name was provided
    if (author !== "") {
      const caption = document.createElement("figcaption");
      caption.className = "recommendation-author";
      caption.textContent = author;
      card.appendChild(caption);
    }

    return card;
  }

  // Validate the form and add the new recommendation
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const message = messageInput.value.trim();
    const author = nameInput.value.trim();

    // Stop and explain the problem when the message is empty
    if (message === "") {
      messageInput.value = "";
      setMessageError(true);
      messageInput.focus();
      return;
    }

    setMessageError(false);

    newestCard = createRecommendation(message, author);
    recommendationsGrid.appendChild(newestCard);

    form.reset();
    confirmationDialog.showModal();
  });

  // Clear the error as soon as the visitor starts typing
  messageInput.addEventListener("input", function () {
    if (!errorMessage.hidden) {
      setMessageError(false);
    }
  });

  // Close the dialog when the backdrop is clicked
  confirmationDialog.addEventListener("click", function (event) {
    if (event.target === confirmationDialog) {
      confirmationDialog.close();
    }
  });

  // Bring the new recommendation into view after the dialog closes
  confirmationDialog.addEventListener("close", function () {
    if (newestCard) {
      newestCard.scrollIntoView({ block: "nearest" });
    }
  });
}


/* ========================================
   3. BACK TO TOP BUTTON
======================================== */

function initBackToTop() {
  const backToTop = document.querySelector(".back-to-top");

  if (!backToTop) {
    return;
  }

  // Number of pixels the page must scroll before the button appears
  const SHOW_AFTER_PX = 400;

  function updateVisibility() {
    backToTop.classList.toggle("is-visible", window.scrollY > SHOW_AFTER_PX);
  }

  window.addEventListener("scroll", updateVisibility, { passive: true });

  // Set the correct state on load in case the page opens already scrolled
  updateVisibility();
}


/* ========================================
   4. ACTIVE NAVIGATION LINK
======================================== */

function initActiveNavLink() {
  const links = Array.from(document.querySelectorAll(".nav-link"));
  const sections = links
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  if (links.length === 0 || sections.length === 0) {
    return;
  }

  let isUpdateScheduled = false;

  // Mark the link of the last section whose top has passed a line near the top of the viewport
  function updateCurrentLink() {
    isUpdateScheduled = false;

    const markerPosition = window.innerHeight * 0.35;
    const reachedBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let currentSection = reachedBottom ? sections[sections.length - 1] : null;

    if (!reachedBottom) {
      sections.forEach(function (section) {
        if (section.getBoundingClientRect().top <= markerPosition) {
          currentSection = section;
        }
      });
    }

    links.forEach(function (link) {
      const isCurrent = currentSection !== null && link.getAttribute("href") === "#" + currentSection.id;

      if (isCurrent) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Limit updates to one per animation frame while scrolling
  window.addEventListener("scroll", function () {
    if (!isUpdateScheduled) {
      isUpdateScheduled = true;
      window.requestAnimationFrame(updateCurrentLink);
    }
  }, { passive: true });

  window.addEventListener("resize", updateCurrentLink);

  updateCurrentLink();
}


/* ========================================
   5. INITIALIZATION
======================================== */

// The script is loaded with defer, so the DOM is ready at this point
initNavigationMenu();
initRecommendationForm();
initBackToTop();
initActiveNavLink();