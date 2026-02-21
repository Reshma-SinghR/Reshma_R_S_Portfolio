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
  const meExtra = document.querySelector(".me-extra");
  if (!meExtra) return;

  meExtra.style.opacity = "0";
  meExtra.style.transform = "translateY(10px)";

  setTimeout(() => {
    meExtra.style.transition = "all 0.6s ease";
    meExtra.style.opacity = "1";
    meExtra.style.transform = "translateY(0)";
  }, 400);
});
@keyframes floatAvatar {
        0% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-10px);
        }
        100% {
          transform: translateY(0px);
        }
      }

      .avatar-name {
        font-weight: 600;
      }

      .avatar-role {
        font-size: 13px;
        color: #aaa;
      }

      /* Mobile */
      @media (max-width: 900px) {
        .me-content-row {
          flex-direction: column-reverse;
          gap: 30px;
        }

        .me-text {
          text-align: center;
        }
      }