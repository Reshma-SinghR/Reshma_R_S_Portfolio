import useFluidCursor from "./fluid-cursor.js";

document.addEventListener("DOMContentLoaded", () => {
  useFluidCursor();
});

// Video autoplay (safe check)
const video = document.getElementById("demo-video");
const playOverlay = document.getElementById("play-overlay");

if (video && playOverlay) {
  playOverlay.addEventListener("click", () => {
    video.play();
    playOverlay.classList.add("hidden");
  });

  setTimeout(() => {
    video
      .play()
      .then(() => {
        playOverlay.classList.add("hidden");
      })
      .catch(() => {});
  }, 1500);
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document
      .querySelector(this.getAttribute("href"))
      ?.scrollIntoView({ behavior: "smooth" });
  });
});

// Fade-in effect for hero section

document.addEventListener("DOMContentLoaded", () => {
  const textEl = document.getElementById("typing-text");

  if (!textEl) return;

  const words = [
    { text: "Software Developer", class: "word-software" },
    { text: "Web Developer", class: "word-web" },
    { text: "Founder", class: "word-founder" },
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = words[wordIndex];
    const fullText = current.text;

    if (!isDeleting) {
      charIndex++;
    } else {
      charIndex--;
    }

    const visibleText = fullText.substring(0, charIndex);
    textEl.innerHTML = `<span class="${current.class}">${visibleText}</span>`;

    let speed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === fullText.length) {
      speed = 1200; // pause after typing
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});

document.addEventListener("DOMContentLoaded", () => {
  const burger = document.getElementById("burger");
  const navList = document.getElementById("navList");

  if (burger && navList) {
    burger.addEventListener("click", () => {
      navList.classList.toggle("active");
    });

    document.querySelectorAll(".nav-list a").forEach((link) => {
      link.addEventListener("click", () => {
        navList.classList.remove("active");
      });
    });
  }
});
