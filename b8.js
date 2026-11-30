document.addEventListener('DOMContentLoaded', () => {
  // 1. Set current copyright year dynamically in footer
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Full Screen Lightbox & Native Fullscreen Handler
  const modal = document.getElementById('fullscreenModal');
  const modalBody = document.getElementById('fsModalBody');
  const modalTitle = document.getElementById('fsModalTitle');
  const closeBtn = document.getElementById('fsCloseBtn');
  const backdrop = document.getElementById('fsBackdrop');
  const triggers = document.querySelectorAll('.fullscreen-trigger');
  const inlineVideo = document.getElementById('studioVideo');

  function openFullscreenViewer(type, src, title) {
    if (!modal || !modalBody) return;

    // Pause inline video if playing before opening modal
    if (inlineVideo && !inlineVideo.paused) {
      inlineVideo.pause();
    }

    modalBody.innerHTML = '';
    modalTitle.textContent = title || 'Full Screen Preview';

    if (type === 'video') {
      const videoEl = document.createElement('video');
      videoEl.src = src;
      videoEl.controls = true;
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      modalBody.appendChild(videoEl);
    } else {
      const imgEl = document.createElement('img');
      imgEl.src = src;
      imgEl.alt = title || 'Full Screen Artwork';
      modalBody.appendChild(imgEl);
    }

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Also attempt browser native fullscreen on modal container if supported
    const modalContainer = modal.querySelector('.fs-modal-container');
    if (modalContainer && modalContainer.requestFullscreen && window.innerWidth > 768) {
      modalContainer.requestFullscreen().catch(() => {
        // Fallback smoothly to full-viewport CSS modal if blocked by browser policy
      });
    }
  }

  function closeFullscreenViewer() {
    if (!modal || !modalBody) return;

    // Exit browser native fullscreen if active
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }

    // Stop any playing video inside modal
    const modalVideo = modalBody.querySelector('video');
    if (modalVideo) {
      modalVideo.pause();
      modalVideo.src = '';
    }

    modalBody.innerHTML = '';
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Attach click listeners to every Full Screen button (Post, Flyer, Video)
  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-type');
      const src = btn.getAttribute('data-src');
      const title = btn.getAttribute('data-title');
      openFullscreenViewer(type, src, title);
    });
  });

  // Close controls
  if (closeBtn) {
    closeBtn.addEventListener('click', closeFullscreenViewer);
  }

  if (backdrop) {
    backdrop.addEventListener('click', closeFullscreenViewer);
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeFullscreenViewer();
    }
  });
});
