/* =========================================================
   HEISENDEV – CORE INTERACTION ENGINE
   Safe • Responsive • Performance-First
========================================================= */

"use strict";

/* =========================================================
   GLOBAL HELPERS
========================================================= */
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => scope.querySelectorAll(selector);

/* =========================================================
   PAGE LOADER (CINEMATIC INTRO)
========================================================= */
const loader = $("#loader");

window.addEventListener("load", () => {
  if (!loader) return;

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.pointerEvents = "none";

    setTimeout(() => {
      loader.remove();
    }, 800);
  }, 1200);
});

/* =========================================================
   MOBILE NAV TOGGLE
========================================================= */
const menuToggle = $("#menuToggle");
const navMenu = $(".nav-right");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });
}

/* =========================================================
   SCROLL REVEAL SYSTEM
========================================================= */
const revealElements = $$(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
    rootMargin: "0px 0px -80px 0px",
  }
);

revealElements.forEach((el) => revealObserver.observe(el));

/* =========================================================
   SKILL BAR ANIMATION
========================================================= */
const skillBars = $$(".progress span");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const bar = entry.target;
      const target = bar.dataset.progress;

      if (target) {
        bar.style.width = target + "%";
      }

      skillObserver.unobserve(bar);
    });
  },
  {
    threshold: 0.4,
  }
);

skillBars.forEach((bar) => skillObserver.observe(bar));

/* =========================================================
   ACTIVE NAV LINK (AUTO)
========================================================= */
const navLinks = $$(".nav-right a");

navLinks.forEach((link) => {
  if (link.href === window.location.href) {
    link.classList.add("active");
  }
});

/* =========================================================
   CARD HOVER GLOW (DESKTOP ONLY)
========================================================= */
const cards = $$(".about-card, .skill-card, .project-card, .cert-card, .value-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 0 55px rgba(42,255,0,0.45)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "";
  });
});

/* =========================================================
   SMOOTH SCROLL (INTERNAL LINKS)
========================================================= */
$$("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const target = $(anchor.getAttribute("href"));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
  });
});

/* =========================================================
   PERFORMANCE SAFETY
========================================================= */
/*
  No requestAnimationFrame loops
  No infinite observers
  No heavy scroll listeners
  Mobile-safe by default
*/

/* =========================================================
   DEBUG MODE (OPTIONAL)
========================================================= */
const DEBUG = false;

if (DEBUG) {
  console.log("HeisenDev Engine Loaded");
  console.log("Reveals:", revealElements.length);
  console.log("Skill Bars:", skillBars.length);
}

/* =========================================================
   READY
========================================================= */



function sendMail() {
  var name = document.getElementById("name").value.trim();
  var email = document.getElementById("email").value.trim();
  var message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    alert("Please fill all fields");
    return;
  }

  var subject = "Message from Portfolio";
  var body =
    "Name: " + name + "\n" +
    "Email: " + email + "\n\n" +
    "Message:\n" + message;

  var mailtoLink =
    "mailto:arthirajan957@gmail.com" +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  // THIS LINE WORKS ON PHONE + LAPTOP
  window.location.href = mailtoLink;
}




document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  // close menu on link click
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
    });
  });
});



document.addEventListener("DOMContentLoaded", () => {

  /* MOBILE MENU TOGGLE */
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if(menuToggle){
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  /* AUTO ACTIVE LINK (THE REAL FIX) */
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-right a");

  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if(linkPage === currentPage){
      link.classList.add("active");
    }else{
      link.classList.remove("active");
    }
  });

});




document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if(menuToggle && navMenu){
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});
