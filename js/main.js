/* js/main.js */

document.addEventListener('DOMContentLoaded', () => {
  // Prevent scrolling initially when cover screen is active
  document.documentElement.style.overflow = 'hidden';
  document.body.style.overflow = 'hidden';

  // 1. Invitation Reveal Action
  const revealBtn = document.getElementById('reveal-invitation-btn');
  const preloader = document.getElementById('preloader-overlay');
  
  if (revealBtn && preloader) {
    revealBtn.addEventListener('click', () => {
      // Start background music
      if (window.weddingAudio) {
        window.weddingAudio.play();
      }

      // Hide cover screen overlay
      preloader.classList.add('fade-out');

      // Re-enable scrolling
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';

      // Trigger hero section animations immediately
      setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero .reveal, .hero .reveal-fade');
        heroElements.forEach(el => el.classList.add('revealed'));
      }, 300);
    });
  }

  // 2. Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-fade, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Stop observing once revealed
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // offset so elements fade-in just before entering
  });

  revealElements.forEach(el => {
    // Skip hero elements so they don't animate before cover is dismissed
    if (!el.closest('.hero')) {
      revealObserver.observe(el);
    }
  });

  // 3. Lightbox / Gallery Zoom logic
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  if (galleryItems.length > 0 && lightbox && lightboxImg) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.getAttribute('data-src') || item.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
        // Prevent scrolling while lightbox is active
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // 4. RSVP Form Submission
  const rsvpForm = document.getElementById('rsvp-form');
  const toast = document.getElementById('rsvp-success-toast');

  if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      // Visual feedback loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Blessings...';

      // Simulate network request
      setTimeout(() => {
        submitBtn.innerHTML = 'Thank You!';
        
        // Show success toast banner
        if (toast) {
          toast.classList.add('active');
          setTimeout(() => {
            toast.classList.remove('active');
          }, 4500);
        }

        // Reset form
        rsvpForm.reset();
        
        // Float label resets
        const inputs = rsvpForm.querySelectorAll('.form-control');
        inputs.forEach(input => {
          // Trigger label reset by clearing focus styles
          input.blur();
        });

        // Restore button state
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }, 1500);

      }, 1200);
    });
  }
});
