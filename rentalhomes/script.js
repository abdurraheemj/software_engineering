 const form = document.getElementById('contactForm');
    const thankYouMessage = document.getElementById('thankYouMessage');
    const resetBtn = document.getElementById('resetBtn');

    form.addEventListener('submit', function(event) {
      // Prevent the default page reload
      event.preventDefault();

      // Hide the form and show the thank-you message
      form.classList.add('hidden');
      thankYouMessage.classList.remove('hidden');
    });

    resetBtn.addEventListener('click', function() {
      // Reset fields and swap visibility back
      form.reset();
      thankYouMessage.classList.add('hidden');
      form.classList.remove('hidden');
    });