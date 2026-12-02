
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#mainNav");
const navLinks = document.querySelectorAll(".nav-link");

function closeMobileNav() {
  if (!menuBtn || !nav) return;

  nav.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
  menuBtn.setAttribute("aria-label", "Buka menu");
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu" : "Buka menu"
    );
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  document.addEventListener("click", (event) => {
    if (
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      closeMobileNav();
    }
  });
}


/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


/* =========================================
   ACTIVE NAVIGATION
========================================= */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  sections.forEach((section) => {
    navObserver.observe(section);
  });
}


/* =========================================
   PROJECT SLIDER
========================================= */

const projectSlider = document.getElementById("projectSlider");
const projectPrev = document.getElementById("projectPrev");
const projectNext = document.getElementById("projectNext");

function updateProjectArrows() {
  if (!projectSlider || !projectPrev || !projectNext) return;

  const maxScroll =
    projectSlider.scrollWidth - projectSlider.clientWidth;

  projectPrev.disabled = projectSlider.scrollLeft <= 4;
  projectNext.disabled =
    projectSlider.scrollLeft >= maxScroll - 4;
}

function scrollProjects(direction) {
  if (!projectSlider) return;

  const firstCard =
    projectSlider.querySelector(".project-card");

  if (!firstCard) return;

  const gap =
    parseFloat(getComputedStyle(projectSlider).columnGap) || 24;

  const distance =
    firstCard.getBoundingClientRect().width + gap;

  projectSlider.scrollBy({
    left: direction * distance,
    behavior: "smooth"
  });
}

if (projectSlider && projectPrev && projectNext) {
  projectPrev.addEventListener("click", () => {
    scrollProjects(-1);
  });

  projectNext.addEventListener("click", () => {
    scrollProjects(1);
  });

  projectSlider.addEventListener(
    "scroll",
    updateProjectArrows,
    { passive: true }
  );

  window.addEventListener("resize", updateProjectArrows);
  window.addEventListener("load", updateProjectArrows);

  updateProjectArrows();
}


/* =========================================
   CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const formMsg = document.getElementById("formMsg");

if (contactForm && sendBtn && formMsg) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const originalText = sendBtn.innerHTML;

    sendBtn.disabled = true;
    sendBtn.innerHTML = "Sending...";
    formMsg.textContent = "";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        formMsg.textContent =
          "Message sent successfully. Thank you for contacting me.";

        contactForm.reset();
      } else {
        formMsg.textContent =
          "Failed to send message. Please try again.";
      }

    } catch (error) {
      formMsg.textContent =
        "Connection error. Please check your internet connection.";

    } finally {
      sendBtn.disabled = false;
      sendBtn.innerHTML = originalText;
    }
  });
}


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
  ".hero-content, .hero-visual, .section-heading, " +
  ".about-main, .about-side, .skill-card, " +
  ".projects-slider-wrap, .project-card, " +
  ".experience-card, .certification-card, " +
  ".contact-info, .contact-form-card"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });

} else {
  revealElements.forEach((element) => {
    element.classList.add("active");
  });
}