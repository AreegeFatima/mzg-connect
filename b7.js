document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Menu Toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Copy WhatsApp Number Button (+923006860420)
  const copyPhoneBtn = document.getElementById("copyPhoneBtn");
  const copyFeedback = document.getElementById("copyFeedback");
  const whatsappNumber = "+923006860420";

  if (copyPhoneBtn && copyFeedback) {
    copyPhoneBtn.addEventListener("click", async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(whatsappNumber);
        } else {
          const tempInput = document.createElement("input");
          tempInput.value = whatsappNumber;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand("copy");
          document.body.removeChild(tempInput);
        }
        copyFeedback.textContent = `Copied ${whatsappNumber} to clipboard!`;
      } catch {
        copyFeedback.textContent = `WhatsApp Number: ${whatsappNumber}`;
      }
    });
  }

  // Full Screen Modal & Native Fullscreen Support for Flyer, Post & Video
  const fullscreenModal = document.getElementById("fullscreenModal");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const fullscreenButtons = document.querySelectorAll("[data-fullscreen-src]");

  function openFullscreenItem(type, src, title) {
    if (!fullscreenModal || !modalBody || !modalTitle) return;

    modalTitle.textContent = title || "Full Screen View";
    modalBody.innerHTML = "";

    if (type === "video") {
      const modalVideo = document.createElement("video");
      modalVideo.src = src;
      modalVideo.controls = true;
      modalVideo.autoplay = true;
      modalVideo.playsInline = true;
      modalBody.appendChild(modalVideo);

      fullscreenModal.classList.add("is-open");
      fullscreenModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";

      const targetEl = fullscreenModal.requestFullscreen ? fullscreenModal : modalVideo;
      if (targetEl.requestFullscreen) {
        targetEl.requestFullscreen().catch(() => {});
      }
    } else {
      const modalImg = document.createElement("img");
      modalImg.src = src;
      modalImg.alt = title || "Full Screen Image";
      modalBody.appendChild(modalImg);

      fullscreenModal.classList.add("is-open");
      fullscreenModal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
  }

  function closeFullscreenItem() {
    if (!fullscreenModal || !modalBody) return;

    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }

    const activeVideo = modalBody.querySelector("video");
    if (activeVideo) {
      activeVideo.pause();
      activeVideo.src = "";
    }

    modalBody.innerHTML = "";
    fullscreenModal.classList.remove("is-open");
    fullscreenModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  fullscreenButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.getAttribute("data-fullscreen-type");
      const src = btn.getAttribute("data-fullscreen-src");
      const title = btn.getAttribute("data-fullscreen-title");
      openFullscreenItem(type, src, title);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeFullscreenItem);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", closeFullscreenItem);
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && fullscreenModal && fullscreenModal.classList.contains("is-open")) {
      closeFullscreenItem();
    }
  });
});
