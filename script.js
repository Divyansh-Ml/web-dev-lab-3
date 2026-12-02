// 1. Functional Contact Form Validation & Feedback
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault(); // Page reload rokne ke liye

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      alert('Please fill out all fields before sending.');
      return;
    }

    // Confirmation message dikhao
    let statusMsg = document.getElementById('form-status');
    if (!statusMsg) {
      statusMsg = document.createElement('p');
      statusMsg.id = 'form-status';
      statusMsg.style.marginTop = '0.75rem';
      statusMsg.style.fontWeight = '600';
      statusMsg.style.color = '#15803d';
      statusMsg.style.textAlign = 'center';
      contactForm.appendChild(statusMsg);
    }

    statusMsg.textContent = `Thanks, ${name}! Your message has been received.`;
    contactForm.reset();
  });
}

// 2. Typing / Rotating Role Text in Hero Section
const roleElement = document.querySelector('.animated-role');
const roles = ['Full Stack Developer', 'Python Programmer', 'UI/UX Enthusiast'];
let roleIndex = 0;

if (roleElement) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
  }, 2500);
}

// 3. Smooth Scroll & Back-to-Top Visibility Toggle
const backToTopBtn = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (!backToTopBtn) return;
  if (window.scrollY > 300) {
    backToTopBtn.style.opacity = '1';
    backToTopBtn.style.pointerEvents = 'auto';
  } else {
    backToTopBtn.style.opacity = '0';
    backToTopBtn.style.pointerEvents = 'none';
  }
});