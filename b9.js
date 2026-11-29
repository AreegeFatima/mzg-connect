(() => {
  const WHATSAPP_NUMBER = "923208369596";

  // Dynamic footer year
  const yearSpan = document.getElementById("yearSpan");
  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // Mobile Navigation Menu Toggle
  const navToggleBtn = document.getElementById("navToggleBtn");
  const headerRight = document.getElementById("headerRight");

  function closeMobileNav() {
    if (!headerRight || !navToggleBtn) return;
    headerRight.classList.remove("is-open");
    navToggleBtn.setAttribute("aria-expanded", "false");
  }

  navToggleBtn?.addEventListener("click", () => {
    if (!headerRight) return;
    const expanded = headerRight.classList.toggle("is-open");
    navToggleBtn.setAttribute("aria-expanded", String(expanded));
  });

  headerRight?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileNav);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 780) {
      closeMobileNav();
    }
  });

  // Back to Top Button
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  scrollTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Medium Video Play/Pause Button Sync
  const showcaseVideo = document.getElementById("showcaseVideo");
  const videoPlayToggleBtn = document.getElementById("videoPlayToggleBtn");

  function refreshVideoToggleLabel() {
    if (!showcaseVideo || !videoPlayToggleBtn) return;
    videoPlayToggleBtn.textContent = showcaseVideo.paused ? "Play" : "Pause";
  }

  videoPlayToggleBtn?.addEventListener("click", () => {
    if (!showcaseVideo) return;
    if (showcaseVideo.paused) {
      showcaseVideo.play().catch(() => {});
    } else {
      showcaseVideo.pause();
    }
    refreshVideoToggleLabel();
  });

  showcaseVideo?.addEventListener("play", refreshVideoToggleLabel);
  showcaseVideo?.addEventListener("pause", refreshVideoToggleLabel);
  refreshVideoToggleLabel();

  // Full-Screen Lightbox Modal for Flyer, Post & Video
  const lightbox = document.getElementById("mediaLightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxPanel = document.getElementById("lightboxPanel");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxContent = document.getElementById("lightboxContent");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const requestNativeFullscreenBtn = document.getElementById("requestNativeFullscreenBtn");

  let lastTriggerEl = null;

  function openMediaLightbox(type, src, title, triggerEl) {
    if (!lightbox || !lightboxContent) return;
    lastTriggerEl = triggerEl || null;

    if (showcaseVideo && !showcaseVideo.paused) {
      showcaseVideo.pause();
    }

    if (lightboxTitle) {
      lightboxTitle.textContent = title || "Full Screen View";
    }
    lightboxContent.innerHTML = "";

    if (type === "video") {
      const vid = document.createElement("video");
      vid.src = src;
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      lightboxContent.appendChild(vid);
    } else {
      const img = document.createElement("img");
      img.src = src;
      img.alt = title || "N.S Enterprise Media";
      lightboxContent.appendChild(img);
    }

    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    closeLightboxBtn?.focus();
  }

  function closeMediaLightbox() {
    if (!lightbox) return;
    const activeVideo = lightboxContent?.querySelector("video");
    if (activeVideo) {
      activeVideo.pause();
    }
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    lightbox.hidden = true;
    if (lightboxContent) {
      lightboxContent.innerHTML = "";
    }
    document.body.style.overflow = "";
    refreshVideoToggleLabel();
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.querySelectorAll(".fullscreen-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openMediaLightbox(
        btn.getAttribute("data-media-type"),
        btn.getAttribute("data-media-src"),
        btn.getAttribute("data-media-title"),
        btn
      );
    });
  });

  closeLightboxBtn?.addEventListener("click", closeMediaLightbox);
  lightboxBackdrop?.addEventListener("click", closeMediaLightbox);

  requestNativeFullscreenBtn?.addEventListener("click", () => {
    if (!lightboxPanel) return;
    if (!document.fullscreenElement) {
      lightboxPanel.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeMediaLightbox();
    }
  });

  // Soap Card Buttons -> Pre-fill Order Form & Scroll to Order Section
  const soapChoice = document.getElementById("soapChoice");
  const orderQty = document.getElementById("orderQty");
  const orderSection = document.getElementById("order");
  const orderStatusMsg = document.getElementById("orderStatusMsg");
  const aboutJumpOrderBtn = document.getElementById("aboutJumpOrderBtn");

  document.querySelectorAll(".choose-soap-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-soap-value");
      if (soapChoice && value) {
        soapChoice.value = value;
      }
      if (orderStatusMsg && value) {
        orderStatusMsg.textContent = `Selected: ${value}. Enter quantity below to order on WhatsApp.`;
      }
      orderSection?.scrollIntoView({ behavior: "smooth" });
      orderQty?.focus();
    });
  });

  aboutJumpOrderBtn?.addEventListener("click", () => {
    orderSection?.scrollIntoView({ behavior: "smooth" });
    orderQty?.focus();
  });

  // WhatsApp Order Form & Copy Action
  const directOrderForm = document.getElementById("directOrderForm");
  const customerMode = document.getElementById("customerMode");
  const orderLocation = document.getElementById("orderLocation");
  const copyOrderTextBtn = document.getElementById("copyOrderTextBtn");

  function composeWhatsAppMessage() {
    const mode = customerMode?.value || "Direct Customer Order";
    const soap = soapChoice?.value || "Herbal, Lemon & Neem Soaps";
    const qty = orderQty?.value.trim() || "Please share availability";
    const loc = orderLocation?.value.trim() || "Muzaffargarh, Pakistan";

    return [
      "Assalam-o-Alaikum N.S Enterprise,",
      `Order Type: ${mode}`,
      `Soap Variant: ${soap}`,
      `Quantity / Details: ${qty}`,
      `Location: ${loc}`
    ].join("\n");
  }

  directOrderForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = composeWhatsAppMessage();
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    if (orderStatusMsg) {
      orderStatusMsg.textContent = "Opening WhatsApp (+92 320 8369596) with your order details...";
    }
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });

  copyOrderTextBtn?.addEventListener("click", async () => {
    const text = composeWhatsAppMessage();
    try {
      await navigator.clipboard.writeText(text);
      if (orderStatusMsg) {
        orderStatusMsg.textContent = "Order message copied to clipboard.";
      }
    } catch {
      if (orderStatusMsg) {
        orderStatusMsg.textContent = text;
      }
    }
  });
})();