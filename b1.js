(() => {
  "use strict";

  const WHATSAPP_NUMBER = "923017880286";
  const INSTAGRAM_URL = "https://www.instagram.com/mustafai.store/";
  const MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=Ganesh+Wah+Pull%2C+Opposite+Virtual+University+Campus%2C+Multan+Road%2C+Muzaffargarh%2C+Pakistan";

  // 1. Mobile Navigation Toggle
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const mainNav = document.getElementById("mainNav");

  function setMenuState(isOpen) {
    if (!mainNav || !menuToggleBtn) return;
    mainNav.classList.toggle("is-open", isOpen);
    menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
  }

  menuToggleBtn?.addEventListener("click", () => {
    const currentlyOpen = mainNav?.classList.contains("is-open") || false;
    setMenuState(!currentlyOpen);
  });

  mainNav?.querySelectorAll("a").forEach((navLink) => {
    navLink.addEventListener("click", () => setMenuState(false));
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 820) {
      setMenuState(false);
    }
  });

  // 2. Smooth Scrolling Navigation for Same-Page Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // 3. Direct Link Verification for Back to Home, Instagram & Directions
  const backToHomeLink = document.getElementById("backToHomeLink");
  backToHomeLink?.addEventListener("click", (event) => {
    if (backToHomeLink.getAttribute("href") !== "index.html") {
      event.preventDefault();
      window.location.href = "index.html";
    }
  });

  document.querySelectorAll("#contactInstagramBtn, #footerInstagramLink").forEach((el) => {
    if (el instanceof HTMLAnchorElement && !el.href) {
      el.href = INSTAGRAM_URL;
    }
  });

  const getDirectionsBtn = document.getElementById("getDirectionsBtn");
  if (getDirectionsBtn instanceof HTMLAnchorElement && !getDirectionsBtn.href) {
    getDirectionsBtn.href = MAPS_URL;
  }

  // 4. Product WhatsApp Order Buttons with Pre-Filled Product Name
  document.querySelectorAll(".product-order-btn").forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const productName =
        btn.getAttribute("data-product-name") ||
        btn.closest(".product-card")?.querySelector(".product-title")?.textContent?.trim() ||
        "this product";

      const message =
        `Assalamualaikum! I am interested in ${productName} from Mustafai Store. ` +
        `Please share its price and availability.`;

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      if (btn instanceof HTMLAnchorElement) {
        btn.href = waUrl;
      } else {
        event.preventDefault();
        window.open(waUrl, "_blank", "noopener,noreferrer");
      }
    });
  });

  // 5. Flyer & Promotional Image Full-Screen Modal / Lightbox
  const mediaModal = document.getElementById("mediaModal");
  const mediaModalBackdrop = document.getElementById("mediaModalBackdrop");
  const mediaModalTitle = document.getElementById("mediaModalTitle");
  const mediaModalBody = document.getElementById("mediaModalBody");
  const closeMediaModalBtn = document.getElementById("closeMediaModalBtn");
  const promoVideo = document.getElementById("promoVideo");

  let lastFocusedTrigger = null;

  function openImageModal(src, title, triggerEl) {
    if (!mediaModal || !mediaModalBody || !src) return;
    lastFocusedTrigger = triggerEl || null;

    if (promoVideo instanceof HTMLVideoElement && !promoVideo.paused) {
      promoVideo.pause();
    }

    if (mediaModalTitle) {
      mediaModalTitle.textContent = title || "Full Size View";
    }

    mediaModalBody.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = title || "Mustafai Store image preview";
    mediaModalBody.appendChild(img);

    mediaModal.hidden = false;
    document.body.style.overflow = "hidden";
    closeMediaModalBtn?.focus();
  }

  function closeImageModal() {
    if (!mediaModal) return;
    mediaModal.hidden = true;
    if (mediaModalBody) {
      mediaModalBody.innerHTML = "";
    }
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mediaType = btn.getAttribute("data-media-type") || "image";
      if (mediaType === "image") {
        openImageModal(
          btn.getAttribute("data-media-src"),
          btn.getAttribute("data-media-title"),
          btn
        );
      }
    });
  });

  closeMediaModalBtn?.addEventListener("click", closeImageModal);
  mediaModalBackdrop?.addEventListener("click", closeImageModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mediaModal && !mediaModal.hidden) {
      closeImageModal();
    }
  });

  // 6. Advertisement Video Play/Pause & Fullscreen API Controls
  const videoPlayPauseBtn = document.getElementById("videoPlayPauseBtn");
  const videoFullscreenBtn = document.getElementById("videoFullscreenBtn");
  const videoFrame = document.getElementById("videoFrame");

  function syncPlayButtonText() {
    if (!videoPlayPauseBtn || !(promoVideo instanceof HTMLVideoElement)) return;
    videoPlayPauseBtn.textContent = promoVideo.paused ? "Play" : "Pause";
  }

  videoPlayPauseBtn?.addEventListener("click", () => {
    if (!(promoVideo instanceof HTMLVideoElement)) return;
    if (promoVideo.paused) {
      promoVideo.play().catch(() => {});
    } else {
      promoVideo.pause();
    }
    syncPlayButtonText();
  });

  promoVideo?.addEventListener("play", syncPlayButtonText);
  promoVideo?.addEventListener("pause", syncPlayButtonText);
  syncPlayButtonText();

  videoFullscreenBtn?.addEventListener("click", () => {
    if (!(promoVideo instanceof HTMLVideoElement)) return;

    const targetEl = promoVideo.requestFullscreen ? promoVideo : videoFrame;
    if (!document.fullscreenElement) {
      if (typeof promoVideo.requestFullscreen === "function") {
        promoVideo.requestFullscreen().catch(() => {});
      } else if (targetEl && typeof targetEl.requestFullscreen === "function") {
        targetEl.requestFullscreen().catch(() => {});
      }
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });
})();