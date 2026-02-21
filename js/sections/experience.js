document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".timeline-item").forEach((item) => {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "translateY(-4px)";
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "";
    });
  });
});
