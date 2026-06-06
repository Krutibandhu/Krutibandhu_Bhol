/* ==========================================
   PREMIUM PORTFOLIO JAVASCRIPT
   Interactivity, Animations & Modal System
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  /* --- Custom Cursor Trail --- */
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.custom-cursor-follower');
  
  if (cursor && follower) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      cursor.style.left = mouseX + 'px';
      cursor.style.top = mouseY + 'px';
    });
    
    // Smooth trailing effect for follower
    function animateFollower() {
      // Linear interpolation (lerp)
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      
      follower.style.left = followerX + 'px';
      follower.style.top = followerY + 'px';
      
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
    
    // Hover states for interactive elements
    const hoverElements = document.querySelectorAll('a, button, .project-card, .filter-tab, .slider-btn, .social-btn, .form-input');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        follower.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        follower.classList.remove('hovered');
      });
    });
  }

  /* --- Sticky Header & Active Nav Links --- */
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');
  
  window.addEventListener('scroll', () => {
    // Header class update
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Active navigation link detection
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 250)) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  /* --- Mobile Navigation Toggle --- */
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('nav');
  
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      // Animation indicator
      const spans = navToggle.querySelectorAll('span');
      spans[0].style.transform = navMenu.classList.contains('active') ? 'rotate(45deg) translate(6px, 6px)' : 'none';
      spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
      spans[2].style.transform = navMenu.classList.contains('active') ? 'rotate(-45deg) translate(5px, -5px)' : 'none';
    });
    
    // Close mobile nav when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      });
    });
  }

  /* --- Typing Animation (Hero Section) --- */
  const typingElement = document.querySelector('.typing-text');
  if (typingElement) {
    const words = JSON.parse(typingElement.getAttribute('data-words'));
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeDelay = 150;
    
    function type() {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeDelay = 60; // Faster deleting speed
      } else {
        typingElement.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeDelay = 120; // Default typing speed
      }
      
      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeDelay = 2000; // Pause at the end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeDelay = 500; // Pause before typing next word
      }
      
      setTimeout(type, typeDelay);
    }
    
    // Start typing loop
    setTimeout(type, 1000);
  }

  /* --- Skill Section Progress Animation --- */
  const skillsSection = document.querySelector('#skills');
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  
  if (skillsSection && skillBars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            bar.style.width = percentage;
          });
          observer.unobserve(entry.target); // Animate only once
        }
      });
    }, { threshold: 0.2 });
    
    observer.observe(skillsSection);
  }

  /* --- Intersection Observer for Fade-In Reveals --- */
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    
    revealElements.forEach(el => revealObserver.observe(el));
  }

  /* --- Testimonials Slider Carousel --- */
  const testimonials = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.querySelector('.slider-btn.prev');
  const nextBtn = document.querySelector('.slider-btn.next');
  const togglePlayBtn = document.querySelector('.slider-btn.toggle-play');
  const playPauseIcon = document.getElementById('play-pause-icon');
  let currentSlide = 0;
  let slideInterval;
  let isPlaying = true;
  
  if (testimonials.length > 0) {
    function showSlide(index) {
      testimonials.forEach(t => t.classList.remove('active'));
      
      // Wrap-around bounds checking
      if (index >= testimonials.length) currentSlide = 0;
      else if (index < 0) currentSlide = testimonials.length - 1;
      else currentSlide = index;
      
      testimonials[currentSlide].classList.add('active');
    }
    
    function startSlideShow() {
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 6000);
    }
    
    function stopSlideShow() {
      clearInterval(slideInterval);
    }
    
    // Initialize
    showSlide(currentSlide);
    startSlideShow();
    
    // Next/Prev Events
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        if (isPlaying) {
          stopSlideShow();
          startSlideShow();
        }
      });
    }
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        if (isPlaying) {
          stopSlideShow();
          startSlideShow();
        }
      });
    }
    
    // Play/Pause Event
    if (togglePlayBtn && playPauseIcon) {
      togglePlayBtn.addEventListener('click', () => {
        if (isPlaying) {
          stopSlideShow();
          playPauseIcon.className = 'fas fa-play';
          togglePlayBtn.setAttribute('aria-label', 'Play Slideshow');
          isPlaying = false;
        } else {
          showSlide(currentSlide + 1); // transition immediately on play
          startSlideShow();
          playPauseIcon.className = 'fas fa-pause';
          togglePlayBtn.setAttribute('aria-label', 'Pause Slideshow');
          isPlaying = true;
        }
      });
    }
  }

  /* --- Project Filter Logic & Dynamic Details Modal --- */
  
  // Project dataset (to enrich modal view)
  const projectsData = {
    'p1': {
      title: 'Interactive SaaS Analytics Dashboard',
      category: 'Web Development',
      client: 'ScaleFlow Media',
      date: 'Feb 2026',
      tools: 'HTML5, Custom CSS, JS (ES6), D3.js',
      description: 'A premium, real-time analytics portal tailored for modern marketing groups. Built with a full glassmorphism interface, customized interactive charts using D3.js, responsive layouts, data pipelines, and interactive telemetry dashboards.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    'p2': {
      title: 'Futuristic Explainer Motion Graphics',
      category: 'Motion Graphics',
      client: 'Vortex Quantum',
      date: 'Dec 2025',
      tools: 'Adobe After Effects, Illustrator',
      description: 'A 60-second high-end branding product video explaining a distributed computing platform. Engineered kinetic typography, smooth easing keys, futuristic HUD elements, sound effects, and complex shape vector animations.',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80'
    },
    'p3': {
      title: 'Customer Segmentation AI Model',
      category: 'Building AI Models',
      client: 'Vortex Retail',
      date: 'Jan 2026',
      tools: 'Python, Scikit-Learn, Pandas, SQL',
      description: 'Designed and trained an unsupervised clustering model (K-Means & DBSCAN) to segment active customers. Engineered data processing pipelines in Python, resolved feature scales, and exported segmented profiles to an interactive Tableau panel.',
      image: 'https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&w=800&q=80'
    },
    'p4': {
      title: 'Educational Tech Documentary',
      category: 'Video Editing & Designing',
      client: 'CodeChronicles (100k+ Subs)',
      date: 'Oct 2025',
      tools: 'Premiere Pro, Audition, DaVinci Resolve',
      description: 'Edited and designed a 25-minute documentary covering the history of computing. Handled full pacing structure, narrative continuity, multi-mic audio mastering, color correction, ambient soundscapes, and vector graphic overlay assets.',
      image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80'
    },
    'p5': {
      title: 'High-Conversion Product Ad Creatives',
      category: 'Ad Creatives',
      client: 'Apex Supplements',
      date: 'Mar 2026',
      tools: 'After Effects, Figma, Photoshop',
      description: 'Created a set of animated digital ad assets for social media marketing, achieving a 4.2% click-through rate. Crafted 3D product rotations, glowing neon callouts, dynamic transitions, and psychological CTA overlays.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80'
    },
    'p6': {
      title: 'AsthaConnect App UI & Architecture',
      category: 'Web Development',
      client: 'AsthaConnect Startup Project',
      date: 'Active',
      tools: 'HTML5, CSS3 Grid, JavaScript, Figma',
      description: 'Developing the complete frontend design and system architecture for a responsive community portal. Engineered modular grid cards, complex API-linked widgets, glassmorphism containers, and optimized page speed layouts.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80'
    }
  };

  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');
  
  if (filterTabs.length > 0 && projectCards.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active tab class
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const filter = tab.getAttribute('data-filter');
        
        projectCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            setTimeout(() => {
              card.style.opacity = '1';
              card.style.transform = 'scale(1)';
            }, 50);
          } else {
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
              card.style.display = 'none';
            }, 300);
          }
        });
      });
    });
  }

  // Modal display elements
  const modal = document.querySelector('.project-modal');
  const modalClose = document.querySelector('.modal-close');
  
  if (modal && modalClose) {
    projectCards.forEach(card => {
      card.addEventListener('click', () => {
        const id = card.getAttribute('data-id');
        const data = projectsData[id];
        
        if (data) {
          // Inject data into modal DOM
          modal.querySelector('.modal-image').src = data.image;
          modal.querySelector('.modal-image').alt = data.title;
          modal.querySelector('.modal-title').textContent = data.title;
          modal.querySelector('.modal-category').textContent = data.category;
          modal.querySelector('.modal-desc').textContent = data.description;
          
          const metaValues = modal.querySelectorAll('.modal-meta-value');
          metaValues[0].textContent = data.client;
          metaValues[1].textContent = data.date;
          metaValues[2].textContent = data.tools;
          
          // Show Modal
          modal.classList.add('active');
          document.body.style.overflow = 'hidden'; // Stop scroll background
        }
      });
    });
    
    // Close events
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    
    // ESC key close
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
    
    function closeModal() {
      modal.classList.remove('active');
      document.body.style.overflow = 'auto'; // Enable scroll
    }
  }

  /* --- Contact Form Submission Handler --- */
  const contactForm = document.querySelector('.contact-form-panel form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalText = submitBtn.innerHTML;
      
      // Animate sending state
      submitBtn.innerHTML = 'Sending message <i class="fas fa-spinner fa-spin"></i>';
      submitBtn.style.opacity = '0.7';
      submitBtn.disabled = true;
      
      // Simulate API submit delay
      setTimeout(() => {
        // Visual success overlay feedback
        submitBtn.innerHTML = 'Message Sent <i class="fas fa-check"></i>';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
        submitBtn.style.boxShadow = '0 0 15px rgba(16, 185, 129, 0.4)';
        
        // Form field reset
        contactForm.reset();
        
        // Reset button state after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = '';
          submitBtn.style.boxShadow = '';
          submitBtn.style.opacity = '';
          submitBtn.disabled = false;
        }, 3000);
        
      }, 1800);
    });
  }

  /* --- Video Audio Mute/Unmute Toggle --- */
  const video = document.getElementById('hero-avatar-video');
  const audioToggle = document.getElementById('audio-toggle');
  const audioIcon = document.getElementById('audio-icon');
  const audioText = document.getElementById('audio-text');

  if (video && audioToggle) {
    // Start muted to comply with browser autoplay security rules
    video.muted = true;

    audioToggle.addEventListener('click', () => {
      if (video.muted) {
        video.muted = false;
        audioIcon.className = 'fas fa-volume-up';
        audioText.textContent = 'Mute';
      } else {
        video.muted = true;
        audioIcon.className = 'fas fa-volume-mute';
        audioText.textContent = 'Unmute';
      }
    });
  }
});
