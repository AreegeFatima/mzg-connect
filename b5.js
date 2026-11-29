/* =========================================================
   ALINAY COLLECTION — INTERACTIVE FUNCTIONALITY (b5.js)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. MOBILE NAVIGATION & SMOOTH SCROLLING
     --------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const expanded = navMenu.classList.toggle('is-open');
      mobileToggle.setAttribute('aria-expanded', String(expanded));
      mobileToggle.innerHTML = expanded
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
        navMenu.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });
  }

  // Smooth scroll for anchor buttons (such as Explore Collection)
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const id = anchor.getAttribute('href');
      if (id && id.length > 1) {
        const el = document.querySelector(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------------------------------------------------------
     2. REUSABLE IMAGE LIGHTBOX VIEWER
     --------------------------------------------------------- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxStage = document.getElementById('lightboxStage');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, alt) {
    if (!lightboxModal || !lightboxImage) return;
    lightboxImage.src = src;
    lightboxImage.alt = alt || 'Alinay Collection Full View';
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!lightboxModal.classList.contains('is-open') && lightboxImage) {
        lightboxImage.src = '';
      }
    }, 240);
  }

  // Hero Poster (postb5.jpeg)
  const heroPosterCard = document.getElementById('heroPosterCard');
  const heroPosterHint = document.getElementById('heroPosterHint');

  [heroPosterCard, heroPosterHint].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      openLightbox('postb5.jpeg', 'Alinay Collection Promotional Post');
    });
  });

  if (heroPosterCard) {
    heroPosterCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox('postb5.jpeg', 'Alinay Collection Promotional Post');
      }
    });
  }

  // Collection Cards (a.jpeg, b.jpeg, c.jpeg, d.jpeg)
  document.querySelectorAll('.collection-card').forEach((card) => {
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

  // Flyer (flyerb5.jpeg)
  const flyerBox = document.getElementById('flyerBox');
  const viewFlyerBtn = document.getElementById('viewFlyerBtn');

  [flyerBox, viewFlyerBtn].forEach((el) => {
    if (!el) return;
    el.addEventListener('click', () => {
      openLightbox('flyerb5.jpeg', 'Alinay Collection Promotional Flyer');
    });
  });

  if (flyerBox) {
    flyerBox.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox('flyerb5.jpeg', 'Alinay Collection Promotional Flyer');
      }
    });
  }

  // Close controls: button, click outside, Escape key
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal || e.target === lightboxStage) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightboxModal && lightboxModal.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  /* ---------------------------------------------------------
     3. PROMOTIONAL VIDEO ("Watch Advertisement" Button)
     --------------------------------------------------------- */
  const promoVideo = document.getElementById('promoVideo');
  const watchAdBtn = document.getElementById('watchAdBtn');

  if (promoVideo && watchAdBtn) {
    watchAdBtn.addEventListener('click', () => {
      promoVideo.scrollIntoView({ behavior: 'smooth', block: 'center' });
      if (promoVideo.paused) {
        promoVideo.play();
      } else {
        promoVideo.pause();
      }
    });

    promoVideo.addEventListener('play', () => {
      watchAdBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause Advertisement';
    });

    promoVideo.addEventListener('pause', () => {
      watchAdBtn.innerHTML = '<i class="fa-solid fa-play"></i> Watch Advertisement';
    });

    promoVideo.addEventListener('ended', () => {
      watchAdBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Replay Advertisement';
    });
  }

  /* ---------------------------------------------------------
     4. HEADER SHADOW & ACTIVE SECTION LINK ON SCROLL
     --------------------------------------------------------- */
  const siteHeader = document.querySelector('.site-header');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
    }

    let activeId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 125;
      const height = sec.offsetHeight;
      if (window.scrollY >= top && window.scrollY < top + height) {
        activeId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (activeId && link.getAttribute('href') === `#${activeId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     5. SUBTLE SCROLL REVEAL ANIMATIONS
     --------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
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

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
});