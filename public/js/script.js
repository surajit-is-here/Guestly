// public/js/script.js
(() => {
  'use strict'

  // Fetch all the forms that is to apply custom Bootstrap validation styles to
  const forms = document.querySelectorAll('.needs-validation')

  // Loop over them and prevent submission
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()


const shareBtn = document.querySelector('#share-btn');

if (shareBtn) {
  shareBtn.addEventListener('click', async () => {
    // Data to be shared
    const shareData = {
      title: document.title, // Gets the listing title from the page title
      text: "Check out this amazing place on Guestly!",
      url: window.location.href, // Current page URL
    };

    try {
      // Check if the browser supports the Web Share API
      if (navigator.share) {
        await navigator.share(shareData);
        console.log("Shared successfully");
      } else {
        // Fallback: Copy to clipboard if sharing isn't supported
        await navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard! (Sharing not supported on this browser)");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  });
}

// Wait for the window to finish loading
window.addEventListener('load', () => {
  // Find any alerts on the page
  const alerts = document.querySelectorAll('.alert');

  alerts.forEach((alert) => {
      setTimeout(() => {
          // Check if the alert still exists in the DOM
          if (alert) {
              const bsAlert = new bootstrap.Alert(alert);
              bsAlert.close();
          }
      }, 5000);
  });
});