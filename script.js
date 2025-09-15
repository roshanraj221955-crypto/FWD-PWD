// Copy WhatsApp number

document.getElementById('copy-whatsapp').addEventListener('click', function () {

  const number = '+919080860830';

  navigator.clipboard.writeText(number).then(() => {

    this.textContent = 'Copied ✓';

    setTimeout(() => (this.textContent = 'Copy WhatsApp'), 2000);

  });

});

// Smooth scroll for internal links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener('click', function (e) {

    e.preventDefault();

    const id = this.getAttribute('href').substring(1);

    const target = document.getElementById(id);

    if (target) target.scrollIntoView({ behavior: 'smooth' });

  });

});