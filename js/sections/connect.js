document.addEventListener("DOMContentLoaded", () => {
  const cta = document.querySelector(".connect-cta");
  if (!cta) return;

  cta.addEventListener("mouseenter", () => {
    cta.style.letterSpacing = "1px";
  });

  cta.addEventListener("mouseleave", () => {
    cta.style.letterSpacing = "0";
  });
});
