
/* =========================================
   MOBILE NAVIGATION
========================================= */

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("#mainNav");
const navLinks = document.querySelectorAll(".nav-link");

if (menuBtn && nav) {

  menuBtn.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute(
      "aria-label",
      isOpen ? "Tutup menu" : "Buka menu"
    );

  });

  navLinks.forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Buka menu");

    });

  });

  document.addEventListener("click", event => {

    if (
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {

      nav.classList.remove("open");

      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Buka menu");

    }

  });

}


/* =========================================
   SMOOTH SCROLL
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

  link.addEventListener("click", event => {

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

  const navObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        navLinks.forEach(link => {

          link.classList.toggle(
            "active",
            link.getAttribute("href") ===
            `#${entry.target.id}`
          );

        });

      }

    });

  }, {
    rootMargin: "-30% 0px -60% 0px"
  });

  sections.forEach(section => {
    navObserver.observe(section);
  });

}


/* =========================================
   CONTACT FORM
========================================= */

const contactForm = document.getElementById("contactForm");
const sendBtn = document.getElementById("sendBtn");
const formMsg = document.getElementById("formMsg");

if (contactForm && sendBtn && formMsg) {

  contactForm.addEventListener("submit", async event => {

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
   PROJECT GALLERY MODAL
========================================= */

const galleryItems = document.querySelectorAll(".gallery-item");

const modal = document.getElementById("imgModal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

function openModal(image) {

  if (!modal || !modalImg) return;

  modalImg.src = image.src;
  modalImg.alt = image.alt || "Project preview";

  modal.classList.remove("hidden");

  document.body.style.overflow = "hidden";

  closeModal?.focus();

}


function closeImageModal() {

  if (!modal) return;

  modal.classList.add("hidden");

  document.body.style.overflow = "";

  if (modalImg) {
    modalImg.src = "";
  }

}


galleryItems.forEach(item => {

  item.addEventListener("click", () => {

    const image = item.querySelector("img");

    if (image) {
      openModal(image);
    }

  });

});


if (closeModal) {

  closeModal.addEventListener("click", closeImageModal);

}


if (modal) {

  modal.addEventListener("click", event => {

    if (event.target === modal) {
      closeImageModal();
    }

  });

}


document.addEventListener("keydown", event => {

  if (
    event.key === "Escape" &&
    modal &&
    !modal.classList.contains("hidden")
  ) {

    closeImageModal();

  }

});


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
  ".hero-content, .hero-visual, " +
  ".section-heading, .about-main, .about-side, " +
  ".skill-card, .project-card, .gallery-item, " +
  ".contact-info, .contact-form-card"
);

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.1
    }
  );

  revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add("visible");

  });
// Scroll Reveal Animation
const revealElements = document.querySelectorAll(
  '.reveal, .reveal-left, .reveal-right, .reveal-zoom'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

}

