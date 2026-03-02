// js/main.js
document.addEventListener("DOMContentLoaded", () => {
  // Update cart and wishlist badges
  cart.updateBadge();
  wishlist.updateBadge();

  // Mobile menu toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.querySelector(".nav-links");

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("show");
    });
  }

  // Close mobile menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar") && navLinks.classList.contains("show")) {
      navLinks.classList.remove("show");
    }
  });
});
