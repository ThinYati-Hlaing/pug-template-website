import plusIcon from '../assets/img/image/brochures/plus-icon.svg';
import minusIcon from '../assets/img/image/brochures/minus-icon.svg';
import brochureIcon from '../assets/img/image/brochures/brochureicon.svg';
import brochureActiveIcon from '../assets/img/image/brochures/brochureactiveicon.svg';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get('category');

  // File download handler
  document.querySelectorAll('.download-icon').forEach((icon) => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      const fileUrl = icon.getAttribute('data-file');
      if (fileUrl) {
        window.open(fileUrl, '_blank');
      }
    });
  });

  document.querySelectorAll('.brochure-item').forEach((item) => {
    const wrapper = item.querySelector('.brochure-item-wrapper');
    const toggleBtn = item.querySelector('.brochure-toggle');
    const toggleImg = toggleBtn?.querySelector('img');
    const panel = item.querySelector('.brochure-panel');
    const categorySpan = wrapper?.querySelector('.brochure-icon span');
    const categoryImg = wrapper?.querySelector('.brochure-icon img');

    if (!wrapper || !toggleBtn || !toggleImg || !panel) return;

    toggleImg.src = plusIcon;
    categoryImg.src = brochureIcon; // default icon

    // Open via URL parameter
    if (selectedCategory && categorySpan?.textContent?.trim() === selectedCategory) {
      openPanel(item, panel, toggleImg, categoryImg, categorySpan);
    }

    wrapper.addEventListener('click', () => {
      const isOpen = panel.classList.contains('active');

      // Close all first
      closeAllPanels();

      // If it was closed, open it
      if (!isOpen) {
        openPanel(item, panel, toggleImg, categoryImg, categorySpan);
      }
    });

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      wrapper.click();
    });
  });

  function closeAllPanels() {
    document.querySelectorAll('.brochure-panel').forEach((p) => p.classList.remove('active'));
    document.querySelectorAll('.brochure-toggle img').forEach((img) => (img.src = plusIcon));
    document.querySelectorAll('.brochure-icon img').forEach((img) => (img.src = brochureIcon));
    document.querySelectorAll('.brochure-icon span').forEach((span) => {
      span.style.background = '';
      span.style.webkitBackgroundClip = '';
      span.style.webkitTextFillColor = '';
    });
  }

  function openPanel(item, panel, toggleImg, categoryImg, categorySpan) {
    panel.classList.add('active');
    toggleImg.src = minusIcon;
    categoryImg.src = brochureActiveIcon;
    categorySpan.style.background = 'linear-gradient(to right, #7B65FF, #1B0695)';
    categorySpan.style.webkitBackgroundClip = 'text';
    categorySpan.style.webkitTextFillColor = 'transparent';

    // Scroll to heading (.brochure-item-wrapper)
    const heading = item.querySelector('.brochure-item-wrapper');
    if (heading) {
      setTimeout(() => {
        const headerOffset = 100;
        const elementPosition = heading.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }, 200);
    }
  }
});
