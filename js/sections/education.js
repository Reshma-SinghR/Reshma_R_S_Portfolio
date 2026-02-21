document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".education-content-right").forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.borderColor = "rgba(0, 112, 243, 0.6)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.borderColor = "rgba(255, 255, 255, 0.08)";
    });
  });
});
