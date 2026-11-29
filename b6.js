/* ==========================================================================
   CROCHET MASTERPIECE - INTERACTIVE FUNCTIONALITY (b6.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const navbar = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");
  const backBtn = document.getElementById("backBtn");

  // Fullscreen / Lightbox Elements
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxVideo = document.getElementById("lightboxVideo");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  // Specific Fullscreen Triggers (Post, Flyer, Video)
  const heroFullscreenBtn = document.getElementById("heroFullscreenBtn");
  const viewFlyerBtn = document.getElementById("viewFlyerBtn");
  const openFlyerModalBtn = document.getElementById("openFlyerModalBtn");
  const videoFullscreenBtn = document.getElementById("videoFullscreenBtn");
  const watchVideoFullscreenBtn = document.getElementById("watchVideoFullscreenBtn");
  const promoVideo = document.getElementById("promoVideo");

  /* ------------------------------------------------------------------------
     1. MOBILE HAMBURGER MENU TOGGLE
     ------------------------------------------------------------------------ */
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
      hamburger.setAttribute("aria-expanded", String(!isExpanded));
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    });
  }

  /* ------------------------------------------------------------------------
     2. SMOOTH SCROLLING & AUTO-CLOSE MOBILE MENU
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || !targetId) return;

      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        e.preventDefault();

        if (navMenu && navMenu.classList.contains("active")) {
          navMenu.classList.remove("active");
          hamburger.classList.remove("active");
          hamburger.setAttribute("aria-expanded", "false");
        }

        const navHeight = navbar ? navbar.offsetHeight : 78;
        const targetPosition =
          targetSection.getBoundingClientRect().top + window.scrollY - navHeight + 2;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. BACK BUTTON FUNCTIONALITY (Links directly to index.html)
     ------------------------------------------------------------------------ */
  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      const href = backBtn.getAttribute("href");
      if (href) {
        window.location.href = href;
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. NAVBAR SHADOW & ACTIVE NAVIGATION LINK ON SCROLL
     ------------------------------------------------------------------------ */
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (navbar) {
      if (scrollY > 20) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    const navHeight = navbar ? navbar.offsetHeight + 40 : 120;

    sections.forEach((current) => {
      const sectionTop = current.offsetTop - navHeight;
      const sectionHeight = current.offsetHeight;
      const sectionId = current.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     5. FULLSCREEN VIEW FOR IMAGE (POST, FLYER, COLLECTION) & VIDEO
     ------------------------------------------------------------------------ */
  const openImageFullscreen = (imgSrc, captionText = "") => {
    if (!lightbox || !lightboxImg) return;

    // Hide video if open and pause inline video
    if (promoVideo && !promoVideo.paused) {
      promoVideo.pause();
    }
    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.style.display = "none";
      lightboxVideo.src = "";
    }

    lightboxImg.style.display = "block";
    lightboxImg.src = imgSrc;

    if (lightboxCaption) {
      lightboxCaption.textContent = captionText;
    }

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const openVideoFullscreen = async (videoSrc = "videob6.mp4", captionText = "Watch Our Story — Crochet Masterpiece") => {
    // Pause inline video before opening fullscreen view
    if (promoVideo && !promoVideo.paused) {
      promoVideo.pause();
    }

    // Try native browser Fullscreen API on the video element first for true fullscreen
    if (promoVideo && promoVideo.requestFullscreen) {
      try {
        await promoVideo.requestFullscreen();
        promoVideo.muted = false;
        await promoVideo.play();
        return;
      } catch (err) {
        // Fallback to modal fullscreen if browser blocks direct requestFullscreen
      }
    }

    if (!lightbox || !lightboxVideo) return;

    if (lightboxImg) {
      lightboxImg.style.display = "none";
      lightboxImg.src = "";
    }

    lightboxVideo.style.display = "block";
    lightboxVideo.src = videoSrc;
    lightboxVideo.muted = false;

    if (lightboxCaption) {
      lightboxCaption.textContent = captionText;
    }

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    lightboxVideo.play().catch(() => {});
  };

  const closeLightbox = () => {
    if (!lightbox) return;

    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lightboxVideo) {
      lightboxVideo.pause();
      lightboxVideo.src = "";
      lightboxVideo.style.display = "none";
    }

    setTimeout(() => {
      if (lightboxImg) {
        lightboxImg.src = "";
        lightboxImg.style.display = "block";
      }
    }, 300);
  };

  // Collection cards & flyer image box click
  document.querySelectorAll("[data-lightbox-src]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-lightbox-src");
      const caption = trigger.getAttribute("data-lightbox-caption") || "";
      if (src) {
        openImageFullscreen(src, caption);
      }
    });
  });

  // Hero Post (postb6.jpg) Full Screen button & image click
  if (heroFullscreenBtn) {
    heroFullscreenBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openImageFullscreen("postb6.jpg", "Crochet Masterpiece Promotional Post");
    });
  }

  const heroPostImg = document.getElementById("heroPostImg");
  if (heroPostImg) {
    heroPostImg.addEventListener("click", () => {
      openImageFullscreen("postb6.jpg", "Crochet Masterpiece Promotional Post");
    });
  }

  // Flyer (flyerb6.jpg) Full Screen buttons
  if (viewFlyerBtn) {
    viewFlyerBtn.addEventListener("click", () => {
      openImageFullscreen("flyerb6.jpg", "Crochet Masterpiece Promotional Flyer");
    });
  }

  if (openFlyerModalBtn) {
    openFlyerModalBtn.addEventListener("click", () => {
      openImageFullscreen("flyerb6.jpg", "Crochet Masterpiece Promotional Flyer");
    });
  }

  // Video (videob6.mp4) Full Screen buttons
  if (videoFullscreenBtn) {
    videoFullscreenBtn.addEventListener("click", () => {
      openVideoFullscreen("videob6.mp4", "Watch Our Story — Crochet Masterpiece");
    });
  }

  if (watchVideoFullscreenBtn) {
    watchVideoFullscreenBtn.addEventListener("click", () => {
      openVideoFullscreen("videob6.mp4", "Watch Our Story — Crochet Masterpiece");
    });
  }

  // Close lightbox via button, backdrop, or Escape key
  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightboxBackdrop) {
    lightboxBackdrop.addEventListener("click", closeLightbox);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });

  /* ------------------------------------------------------------------------
     6. SUBTLE SCROLL REVEAL ANIMATIONS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }
});