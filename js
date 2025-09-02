// Smooth Scroll
const links = document.querySelectorAll('nav a');
for (const link of links) {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    target.scrollIntoView({ behavior: 'smooth' });
  });
}

// Contact Form Submit
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Thank you for contacting me! I will get back to you soon.');
  this.reset();
});
