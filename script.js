// Ensure the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {

  // ===== Click Me button =====
  const button = document.getElementById('click-me');
  const message = document.getElementById('message');

  if (button && message) {
    button.addEventListener('click', () => {
      message.textContent = "Hello! You clicked the button!";
    });
  }

  // ===== Smooth scrolling for navigation =====
  const navLinks = document.querySelectorAll('nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== Project filter (optional) =====
  const filterButtons = document.querySelectorAll('#project-filters button');
  const projects = document.querySelectorAll('.project');

  if (filterButtons.length > 0 && projects.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');
        projects.forEach(project => {
          project.style.display = (filter === 'all' || project.dataset.category === filter) ? 'block' : 'none';
        });
      });
    });
  }

  // ===== Contact form validation =====
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const msg = document.getElementById('message-input').value.trim();

      // Check if all fields are filled
      if (!name || !email || !msg) {
        alert('Please fill in all fields!');
        return;
      }

      // Basic email validation
      if (!email.includes('@')) {
        alert('Please enter a valid email!');
        return;
      }

      // Success
      alert('Form submitted successfully!');
      form.reset();
    });
  }

  // ===== Optional: Lightbox for project images =====
  projects.forEach(project => {
    const img = project.querySelector('img');
    if (img) {
      img.addEventListener('click', () => {
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `<img src="${img.src}" alt="${img.alt}"><span class="close">&times;</span>`;
        document.body.appendChild(modal);

        // Close modal when clicking X
        modal.querySelector('.close').addEventListener('click', () => {
          modal.remove();
        });

        // Close modal when clicking outside the image
        modal.addEventListener('click', (e) => {
          if (e.target === modal) modal.remove();
        });
      });
    }
  });

});
