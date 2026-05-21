document.addEventListener('DOMContentLoaded', () => {
  // ==========================================================================
  // HEADER SCROLL INTERACTION
  // ==========================================================================
  const header = document.querySelector('header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check in case page is loaded scrolled down
  handleScroll();

  // ==========================================================================
  // MOBILE MENU TOGGLE
  // ==========================================================================
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      
      // Animate burger icon
      const icon = mobileToggle.querySelector('i') || mobileToggle;
      if (navMenu.classList.contains('open')) {
        icon.innerHTML = '✕'; // Close character
      } else {
        icon.innerHTML = '☰'; // Hamburger character
      }
    });

    // Close menu when clicking a link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileToggle.querySelector('i') || mobileToggle;
        icon.innerHTML = '☰';
      });
    });
  }

  // ==========================================================================
  // REVIEWS SLIDER (TESTIMONIALS)
  // ==========================================================================
  const reviewCards = document.querySelectorAll('.review-card');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  let currentReviewIndex = 0;
  let autoSlideInterval;

  if (reviewCards.length > 0) {
    const showReview = (index) => {
      reviewCards.forEach(card => card.classList.remove('active'));
      reviewCards[index].classList.add('active');
    };

    const nextReview = () => {
      currentReviewIndex = (currentReviewIndex + 1) % reviewCards.length;
      showReview(currentReviewIndex);
    };

    const prevReview = () => {
      currentReviewIndex = (currentReviewIndex - 1 + reviewCards.length) % reviewCards.length;
      showReview(currentReviewIndex);
    };

    if (nextBtn && prevBtn) {
      nextBtn.addEventListener('click', () => {
        nextReview();
        resetAutoSlide();
      });

      prevBtn.addEventListener('click', () => {
        prevReview();
        resetAutoSlide();
      });
    }

    // Auto Slide
    const startAutoSlide = () => {
      autoSlideInterval = setInterval(nextReview, 5000);
    };

    const resetAutoSlide = () => {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    };

    // Initialize
    showReview(currentReviewIndex);
    startAutoSlide();
  }

  // ==========================================================================
  // CONTACT FORM SUBMISSION & TOAST NOTIFICATION
  // ==========================================================================
  const contactForm = document.getElementById('shopContactForm');
  const toast = document.getElementById('successToast');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple inputs validation
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const messageInput = document.getElementById('message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('กรุณากรอกข้อมูลให้ครบถ้วนทุกช่องครับ');
        return;
      }

      // Simulate sending state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>กำลังส่งข้อความ...</span>';

      setTimeout(() => {
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Show premium toast
        if (toast) {
          toast.classList.add('show');
          
          // Auto hide toast after 4 seconds
          setTimeout(() => {
            toast.classList.remove('show');
          }, 4000);
        }
      }, 1500);
    });
  }

  // ==========================================================================
  // INTERACTIVE MAP PIN CLICK
  // ==========================================================================
  const mapPin = document.querySelector('.map-pin-container');
  if (mapPin) {
    mapPin.addEventListener('click', () => {
      const tooltip = mapPin.querySelector('.map-pin-tooltip');
      if (tooltip) {
        tooltip.style.transform = 'scale(1.1)';
        tooltip.innerHTML = '☕ ยินดีต้อนรับ! ลด 10% สำหรับเช็กอิน';
        setTimeout(() => {
          tooltip.style.transform = 'scale(1)';
        }, 1500);
      }
    });
  }
});
