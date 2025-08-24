document.addEventListener('DOMContentLoaded', function() {
  // Background slideshow functionality
  const slides = document.querySelectorAll('.slide');
  let currentSlide = 0;
  
  function nextSlide() {
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }
  
  // Change slide every 5 seconds
  setInterval(nextSlide, 5000);
  
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function() {
      navLinks.classList.toggle('active');
      navToggle.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', function() {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
      });
    });
  }
  
  // Smooth scrolling for navigation links
  document.querySelectorAll('nav a, .footer-links a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      if(this.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if(targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80, // Adjust for fixed header
            behavior: 'smooth'
          });
        }
      }
    });
  });
  
  // Animate stats counting
  const statElements = document.querySelectorAll('.stat-number');
  if (statElements.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const stat = entry.target;
          const target = parseInt(stat.getAttribute('data-target'));
          let count = 0;
          const duration = 2000; // 2 seconds
          const frameDuration = 1000 / 60; // 60 fps
          const totalFrames = Math.round(duration / frameDuration);
          const increment = target / totalFrames;
          
          const timer = setInterval(() => {
            count += increment;
            if (count >= target) {
              stat.textContent = target + (stat.textContent.includes('+') ? '+' : '');
              clearInterval(timer);
            } else {
              stat.textContent = Math.round(count) + (stat.textContent.includes('+') ? '+' : '');
            }
          }, frameDuration);
          
          observer.unobserve(stat);
        }
      });
    }, { threshold: 0.5 });
    
    statElements.forEach(stat => {
      observer.observe(stat);
    });
  }
  
  // Testimonial slider
  const testimonialSlides = document.querySelectorAll('.testimonial-slide');
  const prevButton = document.querySelector('.testimonial-prev');
  const nextButton = document.querySelector('.testimonial-next');
  let currentTestimonial = 0;
  
  if (testimonialSlides.length > 0 && prevButton && nextButton) {
    function showTestimonial(index) {
      testimonialSlides.forEach(slide => slide.classList.remove('active'));
      testimonialSlides[index].classList.add('active');
      currentTestimonial = index;
    }
    
    prevButton.addEventListener('click', function() {
      let newIndex = currentTestimonial - 1;
      if (newIndex < 0) newIndex = testimonialSlides.length - 1;
      showTestimonial(newIndex);
    });
    
    nextButton.addEventListener('click', function() {
      let newIndex = currentTestimonial + 1;
      if (newIndex >= testimonialSlides.length) newIndex = 0;
      showTestimonial(newIndex);
    });
    
    // Auto-advance testimonials
    setInterval(() => {
      let newIndex = currentTestimonial + 1;
      if (newIndex >= testimonialSlides.length) newIndex = 0;
      showTestimonial(newIndex);
    }, 7000);
  }
  
  // Lazy loading for images
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src || img.src;
          img.classList.remove('lazy');
          imageObserver.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // Form validation
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // Basic validation will be handled by Formspree
      // This is just for UX feedback
      const submitBtn = this.querySelector('.submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');
      
      btnText.textContent = 'Sending...';
      btnIcon.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
      submitBtn.disabled = true;
    });
  }
});