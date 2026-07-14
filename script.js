// Keep the footer copyright year current automatically.
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Fade project cards in as they scroll into view.
const cards = document.querySelectorAll('.card');

if ('IntersectionObserver' in window && cards.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach((card) => observer.observe(card));
} else {
  // Fallback: just show the cards if IntersectionObserver isn't supported.
  cards.forEach((card) => card.classList.add('is-visible'));
}
