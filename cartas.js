// Animaciones para la página de cartas
document.addEventListener('DOMContentLoaded', () => {
  animateMenuCards();
  animatePhilosophySection();
  initScrollAnimations();
});

// Animar tarjetas de menú con stagger
function animateMenuCards() {
  const cards = document.querySelectorAll('.menu-card');
  cards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = `all 0.6s ease ${index * 0.15}s`;
    
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 100);
  });
}

// Animar sección de filosofía
function animatePhilosophySection() {
  const section = document.querySelector('.philosophy-section');
  if (section) {
    section.style.opacity = '0';
    section.style.transform = 'translateY(60px)';
    section.style.transition = 'all 0.8s ease 0.3s';
    
    setTimeout(() => {
      section.style.opacity = '1';
      section.style.transform = 'translateY(0)';
    }, 100);
  }
}

// Animaciones al scroll
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.cards-section, .philosophy-section').forEach(el => {
    observer.observe(el);
  });
}
