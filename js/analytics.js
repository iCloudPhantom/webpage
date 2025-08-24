// Google Analytics Tracking
// Replace GA_MEASUREMENT_ID with your actual Google Analytics ID
const GA_TRACKING_ID = 'GA_MEASUREMENT_ID';

// Google Analytics setup
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', GA_TRACKING_ID);

// Track form submissions
document.addEventListener('DOMContentLoaded', function() {
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', function() {
      gtag('event', 'form_submission', {
        'event_category': 'Contact',
        'event_label': 'Contact Form Submission'
      });
    });
  }

  // Track outbound links
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const url = this.getAttribute('href');
      if (url.includes(window.location.hostname)) return;
      
      gtag('event', 'outbound_click', {
        'event_category': 'Outbound',
        'event_label': url,
        'transport_type': 'beacon'
      });
    });
  });

  // Track phone calls
  document.querySelectorAll('a[href^="tel:"]').forEach(link => {
    link.addEventListener('click', function() {
      gtag('event', 'phone_call', {
        'event_category': 'Contact',
        'event_label': this.getAttribute('href')
      });
    });
  });

  // Track email clicks
  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function() {
      gtag('event', 'email_click', {
        'event_category': 'Contact',
        'event_label': this.getAttribute('href')
      });
    });
  });
});