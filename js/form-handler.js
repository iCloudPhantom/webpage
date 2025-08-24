// Formspree Form Handling
document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(form);
      const submitBtn = this.querySelector('.submit-btn');
      const btnText = submitBtn.querySelector('.btn-text');
      const btnIcon = submitBtn.querySelector('.btn-icon');
      
      // Show loading state
      status.innerHTML = 'Sending your message...';
      status.className = 'form-status loading';
      
      // Send to Formspree
      fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => {
        if (response.ok) {
          status.innerHTML = 'Thanks for your message! We\'ll get back to you soon.';
          status.className = 'form-status success';
          form.reset();
        } else {
          throw new Error('Form submission failed');
        }
      })
      .catch(error => {
        status.innerHTML = 'Oops! There was a problem sending your message. Please try again.';
        status.className = 'form-status error';
        console.error('Form submission error:', error);
      })
      .finally(() => {
        // Reset button state
        btnText.textContent = 'Send Message';
        btnIcon.innerHTML = '<i class="fas fa-paper-plane"></i>';
        submitBtn.disabled = false;
      });
    });
  }
});