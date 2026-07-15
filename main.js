/* ==========================================================================
   W.Coffee Kitchen & Patisseries - Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Dynamic Cafe Status Indicator
  function updateCafeStatus() {
    const statusBadge = document.getElementById('status-badge');
    if (!statusBadge) return;

    // Use India Standard Time or local browser time (Mysuru time is UTC+5:30)
    // For demo purposes, we will inspect the system time.
    const now = new Date();
    
    // Convert to IST (UTC +5:30) for precision in case visitor has a different time zone
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istTime = new Date(utc + (3600000 * 5.5));
    
    const hours = istTime.getHours();
    const minutes = istTime.getMinutes();
    const currentTimeDecimal = hours + (minutes / 60);

    const openTime = 9.0;    // 9:00 AM
    const closeTime = 22.5;  // 10:30 PM

    statusBadge.className = ''; // Remove loading class

    if (currentTimeDecimal >= openTime && currentTimeDecimal < closeTime) {
      statusBadge.innerHTML = '🟢 Open Now • Closes 10:30 PM';
      statusBadge.classList.add('status-open');
    } else {
      statusBadge.innerHTML = '🔴 Closed • Opens 9:00 AM';
      statusBadge.classList.add('status-closed');
    }
  }

  updateCafeStatus();
  // Update status every minute
  setInterval(updateCafeStatus, 60000);


  // 2. Mobile Sidebar Toggle Controls
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileSidebar = document.querySelector('.mobile-sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-sidebar a');

  function toggleSidebar() {
    mobileSidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('open');
    
    // Animate menu burger icon
    const lines = mobileToggle.querySelector('.menu-icon');
    lines.classList.toggle('active');
  }

  if (mobileToggle && mobileSidebar && sidebarOverlay) {
    mobileToggle.addEventListener('click', toggleSidebar);
    sidebarOverlay.addEventListener('click', toggleSidebar);
    
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mobileSidebar.classList.contains('open')) {
          toggleSidebar();
        }
      });
    });
  }


  // 3. Menu Category Filtering System
  const tabButtons = document.querySelectorAll('.tab-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Toggle active class on buttons
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const category = button.getAttribute('data-category');

      // Filter cards
      menuCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        // Setup simple fade out/in animation
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.classList.add('hidden');
          }
        }, 300);
      });
    });
  });


  // 3b. Category Card to Menu Filter Integration
  const categoryCards = document.querySelectorAll('.category-card');
  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      const filter = card.getAttribute('data-filter');
      const targetBtn = document.querySelector(`.tab-btn[data-category="${filter}"]`);
      if (targetBtn) {
        targetBtn.click();
      }
    });
  });


  // 4. Testimonials / Reviews Slider
  const slides = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev-btn');
  const nextBtn = document.querySelector('.next-btn');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      dots[i].classList.remove('active');
    });

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    slideInterval = setInterval(nextSlide, 6000);
  }

  function stopAutoplay() {
    clearInterval(slideInterval);
  }

  if (slides.length > 0) {
    // Event listeners for controls
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAutoplay(); prevSlide(); startAutoplay(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { stopAutoplay(); nextSlide(); startAutoplay(); });

    dots.forEach(dot => {
      dot.addEventListener('click', (e) => {
        stopAutoplay();
        const index = parseInt(e.target.getAttribute('data-slide'));
        showSlide(index);
        startAutoplay();
      });
    });

    // Start autoplay
    startAutoplay();
  }


  // 5. Scroll Spy Navigation Highlighting
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  function scrollSpy() {
    let currentActive = '';
    const scrollPos = window.scrollY + varHeaderHeight();

    const header = document.querySelector('.main-header');
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPos >= sectionTop && scrollPos < (sectionTop + sectionHeight)) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  }

  function varHeaderHeight() {
    return parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 80;
  }

  window.addEventListener('scroll', scrollSpy);


  // 6. Interactive Reservation Form Submission Mockup
  const bookingForm = document.getElementById('booking-form');
  const dateInput = document.getElementById('booking-date');

  // Set default reservation date to today (July 15, 2026 based on metadata)
  if (dateInput) {
    const today = new Date();
    // format as YYYY-MM-DD
    const yyyy = today.getFullYear();
    let mm = today.getMonth() + 1;
    let dd = today.getDate();
    if (mm < 10) mm = '0' + mm;
    if (dd < 10) dd = '0' + dd;
    dateInput.value = `${yyyy}-${mm}-${dd}`;
    dateInput.min = `${yyyy}-${mm}-${dd}`; // cannot book past days
  }

  // Toast notification helper
  const showToast = (message) => {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.id = 'toast-container';
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <span class="toast-icon">✓</span>
      <span class="toast-message">${message}</span>
    `;
    toastContainer.appendChild(toast);
    
    // Animate in
    setTimeout(() => toast.classList.add('visible'), 10);
    
    // Animate out and remove
    setTimeout(() => {
      toast.classList.remove('visible');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  };

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('booking-name').value;

      // Show toast notification
      showToast(`Table reserved successfully for ${name}!`);

      // Change button state to success
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Table Booked! ✓";
      submitBtn.classList.add('btn-success');
      submitBtn.disabled = true;

      // Reset form fields
      bookingForm.reset();

      // Reset default date
      if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        let mm = today.getMonth() + 1;
        let dd = today.getDate();
        if (mm < 10) mm = '0' + mm;
        if (dd < 10) dd = '0' + dd;
        dateInput.value = `${yyyy}-${mm}-${dd}`;
      }

      // Revert button after 3.5 seconds
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.classList.remove('btn-success');
        submitBtn.disabled = false;
      }, 3500);
    });
  }

  // 7. Scroll Reveal System using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-3d');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // 8. Splash Screen Timer
  const splashScreen = document.getElementById('splash-screen');
  if (splashScreen) {
    document.body.classList.add('no-scroll');
    
    setTimeout(() => {
      splashScreen.classList.add('fade-out');
      document.body.classList.remove('no-scroll');
    }, 2500);
  }
});
