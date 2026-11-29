document.addEventListener("DOMContentLoaded", () => {
  // Mobile navigation menu toggle
  const navToggle = document.getElementById("navToggle");
  const navRight = document.getElementById("navRight");

  if (navToggle && navRight) {
    navToggle.addEventListener("click", () => {
      const isOpen = navRight.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navRight.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navRight.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Back to Home button handler
  const backHomeBtn = document.getElementById("backHomeBtn");
  if (backHomeBtn) {
    backHomeBtn.addEventListener("click", (e) => {
      if (!backHomeBtn.getAttribute("href") && window.history.length > 1) {
        e.preventDefault();
        window.history.back();
      }
    });
  }

  // Full-screen preview modal for Poster and the 4 Collection Dress images
  const fullModal = document.getElementById("fullModal");
  const fullModalImg = document.getElementById("fullModalImg");
  const fullModalCaption = document.getElementById("fullModalCaption");
  const closeFullModal = document.getElementById("closeFullModal");
  const triggers = document.querySelectorAll(".modal-trigger");

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      fullModalImg.src = btn.dataset.img || "";
      fullModalCaption.textContent = btn.dataset.caption || "";
      fullModal.classList.add("open");
      fullModal.setAttribute("aria-hidden", "false");
    });
  });

  const closeModalView = () => {
    if (!fullModal) return;
    fullModal.classList.remove("open");
    fullModal.setAttribute("aria-hidden", "true");
    fullModalImg.src = "";
  };

  if (closeFullModal) closeFullModal.addEventListener("click", closeModalView);
  if (fullModal) {
    fullModal.addEventListener("click", (e) => {
      if (e.target === fullModal) closeModalView();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && fullModal && fullModal.classList.contains("open")) {
      closeModalView();
    }
  });

  // WhatsApp Quick Order Inquiry (Age Group & City only)
  const orderForm = document.getElementById("orderForm");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const age = document.getElementById("ageSelect").value;
      const city = document.getElementById("cityInput").value.trim();
      const phone = "923145103115";

      const message =
        `Assalam-o-Alaikum Kids Fitt! I would like to inquire about an outfit (Rs. 1,650 – Rs. 3,150).\n` +
        `Age Group: ${age}\n` +
        `City: ${city}`;

      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    });
  }
});