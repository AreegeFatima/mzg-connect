/* =========================================================
   DREAMY GIFT STUDIO — INTERACTIVE FUNCTIONALITY (b10.js)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. MOBILE NAVIGATION (BURGER MENU)
     --------------------------------------------------------- */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  function setMenuState(isOpen) {
    if (!mobileMenuBtn || !navMenu) return;
    navMenu.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.innerHTML = isOpen
      ? '<i class="fa-solid fa-xmark"></i>'
      : '<i class="fa-solid fa-bars"></i>';
  }

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !navMenu.classList.contains('open');
      setMenuState(willOpen);
    });

    // Close mobile menu when any navigation link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setMenuState(false);
      });
    });

    // Close mobile menu when clicking outside header
    document.addEventListener('click', (e) => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !mobileMenuBtn.contains(e.target)
      ) {
        setMenuState(false);
      }
    });

    // Reset menu state if resized back to desktop width
    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && navMenu.classList.contains('open')) {
        setMenuState(false);
      }
    });
  }

  /* ---------------------------------------------------------
     2. FULL-SCREEN LIGHTBOX (Hero Poster, Collection & Flyer)
     --------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  function openLightbox(src, altText) {
    if (!lightboxModal || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = altText || 'Dreamy Gift Studio Full Screen Preview';
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!lightboxModal.classList.contains('open') && lightboxImg) {
        lightboxImg.src = '';
      }
    }, 250);
  }

  // Hero Poster Trigger
  const heroPosterTrigger = document.getElementById('heroPosterTrigger');
  const heroPosterCaption = document.getElementById('heroPosterCaption');

  [heroPosterTrigger, heroPosterCaption].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      openLightbox('postb7.jpeg', 'Dreamy Gift Studio Promotional Poster');
    });
  });

  if (heroPosterTrigger) {
    heroPosterTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox('postb7.jpeg', 'Dreamy Gift Studio Promotional Poster');
      }
    });
  }

  // Collection Cards Trigger
  const collectionCards = document.querySelectorAll('.collection-card');
  collectionCards.forEach((card) => {
    const src = card.getAttribute('data-lightbox-src');
    const alt = card.getAttribute('data-lightbox-alt');

    card.addEventListener('click', () => {
      if (src) openLightbox(src, alt);
    });

    card.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && src) {
        e.preventDefault();
        openLightbox(src, alt);
      }
    });
  });

  // Flyer Triggers (Image & Button)
  const flyerTrigger = document.getElementById('flyerTrigger');
  const openFlyerBtn = document.getElementById('openFlyerBtn');

  [flyerTrigger, openFlyerBtn].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      openLightbox('flyerb7.jpeg', 'Dreamy Gift Studio Promotional Flyer');
    });
  });

  if (flyerTrigger) {
    flyerTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox('flyerb7.jpeg', 'Dreamy Gift Studio Promotional Flyer');
      }
    });
  }

  // Close Button
  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
  }

  // Click Outside Image to Close
  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target.id === 'lightboxContent') {
        closeLightbox();
      }
    });
  }

  // ESC Key to Close Lightbox or Mobile Menu
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal && lightboxModal.classList.contains('open')) {
        closeLightbox();
      }
      if (navMenu && navMenu.classList.contains('open')) {
        setMenuState(false);
      }
    }
  });

  /* ---------------------------------------------------------
     3. STUDIO VIDEO CONTROLS ("Watch Our Gift Video" Button)
     --------------------------------------------------------- */
  const studioVideo = document.getElementById('studioVideo');
  const playVideoBtn = document.getElementById('playVideoBtn');

  if (studioVideo && playVideoBtn) {
    playVideoBtn.addEventListener('click', () => {
      studioVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (studioVideo.paused) {
        studioVideo.play();
      } else {
        studioVideo.pause();
      }
    });

    studioVideo.addEventListener('play', () => {
      playVideoBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Gift Video';
    });

    studioVideo.addEventListener('pause', () => {
      playVideoBtn.innerHTML = '<i class="fa-solid fa-play"></i> Watch Our Gift Video';
    });

    studioVideo.addEventListener('ended', () => {
      playVideoBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Replay Gift Video';
    });
  }

  /* ---------------------------------------------------------
     4. HEADER SCROLL SHADOW, ACTIVE NAV & BACK-TO-TOP BUTTON
     --------------------------------------------------------- */
  const siteHeader = document.querySelector('.site-header');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    // Header subtle elevation
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 20);
    }

    // Back-to-top button visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }

    // Active navigation link highlight
    let currentSectionId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      const height = sec.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (currentSectionId && link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     5. SUBTLE SCROLL REVEAL ANIMATIONS
     --------------------------------------------------------- */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }
});