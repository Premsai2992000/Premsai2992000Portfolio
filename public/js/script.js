/**
 * Premsai G H - Portfolio Script
 * High fidelity animations & premium interactions powered by GSAP.
 */

document.addEventListener('DOMContentLoaded', () => {
  
  // Register GSAP Plugins (if available)
  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof TextPlugin !== 'undefined') {
      gsap.registerPlugin(TextPlugin);
    }
  }

  /* ==========================================================================
     1. LOADING SCREEN ANIMATION
     ========================================================================== */
  const loadingScreen = document.getElementById('loading-screen');
  const loaderBar = document.getElementById('loader-bar');
  let loadProgress = 0;

  // Simulate loading progress
  const progressInterval = setInterval(() => {
    loadProgress += Math.random() * 15;
    if (loadProgress >= 90) {
      clearInterval(progressInterval);
    } else {
      if (loaderBar) loaderBar.style.width = `${loadProgress}%`;
    }
  }, 100);

  window.addEventListener('load', () => {
    clearInterval(progressInterval);
    if (loaderBar) loaderBar.style.width = '100%';

    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        // Premium fade out using GSAP
        gsap.timeline()
          .to('#loading-screen .loader', { opacity: 0, y: -20, duration: 0.5, ease: 'power2.inOut' })
          .to(loadingScreen, { 
            opacity: 0, 
            duration: 0.6, 
            ease: 'power2.inOut',
            onComplete: () => {
              loadingScreen.style.display = 'none';
              // Trigger Hero Entrance Animations after loader exits
              initHeroEntrance();
            }
          });
      } else {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
          loadingScreen.style.display = 'none';
        }, 600);
      }
    }, 400);
  });

  /* ==========================================================================
     2. CUSTOM CURSOR
     ========================================================================== */
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let dotX = 0, dotY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth cursor follow effect using animation frame
  function updateCursor() {
    // Lerp (Linear Interpolation) for smooth lagging effect
    cursorX += (mouseX - cursorX) * 0.15;
    cursorY += (mouseY - cursorY) * 0.15;
    
    dotX += (mouseX - dotX) * 0.3;
    dotY += (mouseY - dotY) * 0.3;

    if (cursor) {
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
    }
    if (cursorDot) {
      cursorDot.style.left = `${dotX}px`;
      cursorDot.style.top = `${dotY}px`;
    }
    
    requestAnimationFrame(updateCursor);
  }
  requestAnimationFrame(updateCursor);

  // Hover states for interactive elements
  const hoverElements = document.querySelectorAll('a, button, input, textarea, select, .btn, .timeline-card, .skill-category-card, .cert-card');
  hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursor) cursor.classList.add('hovered');
    });
    el.addEventListener('mouseleave', () => {
      if (cursor) cursor.classList.remove('hovered');
    });
  });

  /* ==========================================================================
     3. STICKY NAV & SCROLL PROGRESS BAR
     ========================================================================== */
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Calculate scroll percentage
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    if (scrollProgress) {
      scrollProgress.style.width = `${scrollPercent}%`;
    }

    // Toggle header styling on scroll
    if (header) {
      if (scrollTop > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Toggle back-to-top button
    if (backToTopBtn) {
      if (scrollTop > 500) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }

    // Active Section Link Highlight
    highlightActiveSection();
  });

  // Back to Top Click Action
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================================
     4. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileNavToggle = document.getElementById('mobile-nav-toggle');
  const primaryNavigation = document.getElementById('primary-navigation');

  if (mobileNavToggle && primaryNavigation) {
    mobileNavToggle.addEventListener('click', () => {
      const isExpanded = mobileNavToggle.getAttribute('aria-expanded') === 'true';
      mobileNavToggle.setAttribute('aria-expanded', !isExpanded);
      primaryNavigation.classList.toggle('open');
    });

    // Close menu when clicking a link
    const navLinks = primaryNavigation.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.setAttribute('aria-expanded', 'false');
        primaryNavigation.classList.remove('open');
      });
    });
  }

  /* ==========================================================================
     5. TYPING TEXT ANIMATION
     ========================================================================== */
  const typingTextEl = document.getElementById('typing-text');
  const roles = ["MuleSoft Platform Architect", "DevOps Engineer"];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingTextEl) return;
    
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      charIndex++;
      typingSpeed = 120; // Natural typing speed
    }

    typingTextEl.textContent = currentRole.substring(0, charIndex);

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  // Start typing after loading screen exits
  setTimeout(typeEffect, 1500);

  /* ==========================================================================
     6. MOUSE PARALLAX ON HERO PROFILE PHOTO
     ========================================================================== */
  const heroSection = document.getElementById('hero');
  const profileImg = document.getElementById('hero-profile-img');
  const imageGlow = document.querySelector('.hero-image-glow');

  if (heroSection && profileImg) {
    heroSection.addEventListener('mousemove', (e) => {
      const { width, height } = heroSection.getBoundingClientRect();
      const clientX = e.clientX - width / 2;
      const clientY = e.clientY - height / 2;

      // Subtle parallax offsets
      const imgX = (clientX / width) * 20;
      const imgY = (clientY / height) * 20;
      const glowX = (clientX / width) * 35;
      const glowY = (clientY / height) * 35;

      if (typeof gsap !== 'undefined') {
        gsap.to(profileImg, { x: imgX, y: imgY, duration: 0.8, ease: 'power2.out' });
        if (imageGlow) {
          gsap.to(imageGlow, { x: glowX, y: glowY, duration: 0.8, ease: 'power2.out' });
        }
      } else {
        profileImg.style.transform = `translate(${imgX}px, ${imgY}px)`;
        if (imageGlow) {
          imageGlow.style.transform = `translate(${glowX}px, ${glowY}px)`;
        }
      }
    });

    // Reset parallax on leave
    heroSection.addEventListener('mouseleave', () => {
      if (typeof gsap !== 'undefined') {
        gsap.to(profileImg, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' });
        if (imageGlow) {
          gsap.to(imageGlow, { x: 0, y: 0, duration: 0.8, ease: 'power2.out' });
        }
      } else {
        profileImg.style.transform = 'translate(0px, 0px)';
        if (imageGlow) {
          imageGlow.style.transform = 'translate(0px, 0px)';
        }
      }
    });
  }

  /* ==========================================================================
     7. GSAP SCROLL-TRIGGERED REVEALS & ANIMS
     ========================================================================== */
  
  // Hero Entrance Animations
  function initHeroEntrance() {
    if (typeof gsap !== 'undefined') {
      const tl = gsap.timeline();
      tl.from('.header', { y: -50, opacity: 0, duration: 0.8, ease: 'power3.out' });
      tl.from('.fade-in-up', {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out'
      }, '-=0.4');
    }
  }

  // Section Scroll Triggers
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    
    // Left Reveals (About section left column)
    gsap.utils.toArray('.reveal-left').forEach(elem => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        x: -50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    // Right Reveals (About timeline)
    gsap.utils.toArray('.reveal-right').forEach(elem => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    // Up Reveals (Cards, items)
    gsap.utils.toArray('.reveal-up').forEach(elem => {
      gsap.from(elem, {
        scrollTrigger: {
          trigger: elem,
          start: 'top 85%',
          toggleActions: 'play none none none'
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out'
      });
    });

    // Counter Animation inside About Section
    ScrollTrigger.create({
      trigger: '.about-stats',
      start: 'top 85%',
      onEnter: () => {
        animateStatsCounters();
      }
    });

    // Skill Bar filling animations
    ScrollTrigger.create({
      trigger: '.skills-grid',
      start: 'top 80%',
      onEnter: () => {
        animateSkillBars();
      }
    });

  } else {
    // Fallback if GSAP is unavailable
    document.querySelectorAll('.reveal-left, .reveal-right, .reveal-up').forEach(el => {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    animateStatsCounters();
    animateSkillBars();
  }

  // Stats Counter Progression
  function animateStatsCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      let count = 0;
      const speed = Math.ceil(target / 40); // Standard animation timeframe
      
      const updateCount = () => {
        count += speed;
        if (count >= target) {
          counter.textContent = target;
        } else {
          counter.textContent = count;
          setTimeout(updateCount, 30);
        }
      };
      updateCount();
    });
  }

  // Skill Bar Expansion
  function animateSkillBars() {
    const bars = document.querySelectorAll('.skill-bar');
    bars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      bar.style.width = targetWidth;
    });
  }

  // Active Navigation Selector
  const sections = document.querySelectorAll('section[id]');
  const menuLinks = document.querySelectorAll('.nav-link');

  function highlightActiveSection() {
    let scrollY = window.pageYOffset;
    
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120; // Offset for header height
      const sectionId = current.getAttribute('id');
      
      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        menuLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

});
