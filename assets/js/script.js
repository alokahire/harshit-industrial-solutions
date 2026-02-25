/* ============================================
   Harshit Industrial Solutions - JavaScript
   Premium Industrial Corporate Website
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Loading Overlay ----------
  const loadingOverlay = document.querySelector('.loading-overlay');
  if (loadingOverlay) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loadingOverlay.classList.add('hidden');
      }, 600);
    });
    // Fallback
    setTimeout(() => {
      loadingOverlay.classList.add('hidden');
    }, 3000);
  }

  // ---------- AOS Init ----------
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
      disable: 'mobile'
    });
  }

  // ---------- Navbar Scroll Effect ----------
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleNavScroll);
  handleNavScroll();

  // ---------- Mobile Menu ----------
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const mobileOverlay = document.querySelector('.mobile-overlay');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
      if (mobileOverlay) mobileOverlay.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close menu on overlay click
    if (mobileOverlay) {
      mobileOverlay.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
        if (mobileOverlay) mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ---------- Active Nav Link ----------
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // ---------- Back to Top ----------
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ---------- Button Ripple Effect ----------
  document.querySelectorAll('.btn-primary, .btn-secondary, .btn-outline, .btn-white').forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ---------- GSAP Hero Animation ----------
  if (typeof gsap !== 'undefined') {
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    if (document.querySelector('.hero')) {
      heroTl
        .from('.hero-badge', { opacity: 0, y: 30, duration: 0.8, delay: 0.5 })
        .from('.hero h1', { opacity: 0, y: 50, duration: 1 }, '-=0.4')
        .from('.hero-desc', { opacity: 0, y: 30, duration: 0.8 }, '-=0.5')
        .from('.hero-buttons', { opacity: 0, y: 30, duration: 0.8 }, '-=0.4')
        .from('.hero-stats .hero-stat', {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.15
        }, '-=0.3')
        .from('.hero-image-wrapper', { opacity: 0, x: 60, duration: 1 }, '-=1')
        .from('.hero-floating-card', {
          opacity: 0,
          scale: 0.8,
          duration: 0.6,
          stagger: 0.2
        }, '-=0.5')
        .from('.hero-scroll-indicator', { opacity: 0, y: -20, duration: 0.6 }, '-=0.3');
    }

    // Page hero animation for inner pages
    if (document.querySelector('.page-hero')) {
      gsap.from('.page-hero .breadcrumb', { opacity: 0, y: 20, duration: 0.6, delay: 0.3 });
      gsap.from('.page-hero h1', { opacity: 0, y: 40, duration: 0.8, delay: 0.5 });
      gsap.from('.page-hero p', { opacity: 0, y: 30, duration: 0.8, delay: 0.7 });
    }
  }

  // ---------- Counter Animation ----------
  const counters = document.querySelectorAll('.counter-number, .hero-stat-number');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.getAttribute('data-target'));
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
          current += step;
          if (current < target) {
            counter.textContent = Math.floor(current) + suffix;
            requestAnimationFrame(updateCounter);
          } else {
            counter.textContent = target + suffix;
          }
        };
        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  // ---------- Staggered Card Animations ----------
  const staggerItems = document.querySelectorAll('[data-stagger]');
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const container = entry.target;
        const children = container.querySelectorAll('[data-stagger-child]');
        children.forEach((child, i) => {
          setTimeout(() => {
            child.style.opacity = '1';
            child.style.transform = 'translateY(0)';
          }, i * 120);
        });
        staggerObserver.unobserve(container);
      }
    });
  }, { threshold: 0.2 });

  staggerItems.forEach(item => {
    const children = item.querySelectorAll('[data-stagger-child]');
    children.forEach(child => {
      child.style.opacity = '0';
      child.style.transform = 'translateY(30px)';
      child.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
    });
    staggerObserver.observe(item);
  });

  // ---------- Contact Form Validation ----------
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      let isValid = true;

      // Reset errors
      this.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
      this.querySelectorAll('.error-message').forEach(el => el.classList.remove('show'));

      // Name
      const name = this.querySelector('#name');
      if (name && name.value.trim().length < 2) {
        showError(name, 'Please enter your full name');
        isValid = false;
      }

      // Email
      const email = this.querySelector('#email');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (email && !emailRegex.test(email.value.trim())) {
        showError(email, 'Please enter a valid email address');
        isValid = false;
      }

      // Phone
      const phone = this.querySelector('#phone');
      const phoneRegex = /^[+]?[\d\s()-]{7,15}$/;
      if (phone && !phoneRegex.test(phone.value.trim())) {
        showError(phone, 'Please enter a valid phone number');
        isValid = false;
      }

      // Message
      const message = this.querySelector('#message');
      if (message && message.value.trim().length < 10) {
        showError(message, 'Message must be at least 10 characters');
        isValid = false;
      }

      if (isValid) {
        // Build WhatsApp message
        const nameVal = name ? name.value.trim() : '';
        const emailVal = email ? email.value.trim() : '';
        const phoneVal = phone ? phone.value.trim() : '';
        const companyEl = this.querySelector('#company');
        const companyVal = companyEl ? companyEl.value.trim() : '';
        const serviceEl = this.querySelector('#service');
        const serviceVal = serviceEl ? serviceEl.options[serviceEl.selectedIndex].text : '';
        const messageVal = message ? message.value.trim() : '';

        let waText = `Hello HIS, I'd like to discuss a project.\n\n`;
        waText += `*Name:* ${nameVal}\n`;
        waText += `*Email:* ${emailVal}\n`;
        waText += `*Phone:* ${phoneVal}\n`;
        if (companyVal) waText += `*Company:* ${companyVal}\n`;
        if (serviceVal && serviceVal !== 'Select a service') waText += `*Service:* ${serviceVal}\n`;
        waText += `\n*Message:*\n${messageVal}`;

        const waURL = `https://wa.me/919922574897?text=${encodeURIComponent(waText)}`;

        // Show success briefly then redirect
        const btn = this.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fab fa-whatsapp"></i> Redirecting to WhatsApp...';
        btn.style.background = '#25D366';
        btn.style.borderColor = '#25D366';
        btn.style.color = '#fff';
        btn.disabled = true;

        setTimeout(() => {
          window.open(waURL, '_blank');
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.style.borderColor = '';
          btn.style.color = '';
          btn.disabled = false;
          contactForm.reset();
        }, 800);
      }
    });
  }

  function showError(input, message) {
    input.classList.add('error');
    const errorDiv = input.parentElement.querySelector('.error-message');
    if (errorDiv) {
      errorDiv.textContent = message;
      errorDiv.classList.add('show');
    }
  }

  // Clear error on input
  document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
    input.addEventListener('input', function() {
      this.classList.remove('error');
      const errorDiv = this.parentElement.querySelector('.error-message');
      if (errorDiv) errorDiv.classList.remove('show');
    });
  });

  // ---------- Smooth Scroll for Anchor Links ----------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---------- Hero Particles ----------
  const particleContainer = document.querySelector('.hero-particles');
  if (particleContainer) {
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('hero-particle');
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.animationDelay = Math.random() * 5 + 's';
      particle.style.opacity = (Math.random() * 0.3 + 0.1).toString();

      if (typeof gsap !== 'undefined') {
        gsap.to(particle, {
          y: -100 - Math.random() * 200,
          x: (Math.random() - 0.5) * 100,
          opacity: 0,
          duration: 4 + Math.random() * 4,
          repeat: -1,
          delay: Math.random() * 5,
          ease: 'none'
        });
      }

      particleContainer.appendChild(particle);
    }
  }

  // ---------- Intersection Observer for fade-in-up ----------
  const fadeElements = document.querySelectorAll('.fade-in-up');
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.7s cubic-bezier(0.4, 0, 0.2, 1)';
    fadeObserver.observe(el);
  });

  // ---------- Typed Text Effect (Hero) ----------
  const typedEl = document.querySelector('.typed-text');
  if (typedEl) {
    const words = ['Erection', 'Commissioning', 'Maintenance', 'Retrofitting', 'Relocation'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
      const currentWord = words[wordIndex];
      if (!isDeleting) {
        typedEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        if (charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(typeEffect, 2000);
          return;
        }
      } else {
        typedEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      }
      setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    typeEffect();
  }

});
