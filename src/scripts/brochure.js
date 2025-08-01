import plusIcon from '../assets/img/image/brochures/plus-icon.svg';
import minusIcon from '../assets/img/image/brochures/minus-icon.svg';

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
    const categoryText = wrapper
      ?.querySelector('.brochure-icon span')
      ?.textContent?.trim();

    if (!wrapper || !toggleBtn || !toggleImg || !panel) return;

    toggleImg.src = plusIcon;

    // Open via URL parameter
    if (selectedCategory && categoryText === selectedCategory) {
      openPanel(item, panel, toggleImg);
    }

    wrapper.addEventListener('click', () => {
      const isOpen = panel.classList.contains('active');

      // Close all first
      closeAllPanels();

      // If it was closed, open it
      if (!isOpen) {
        openPanel(item, panel, toggleImg);
      }
    });

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      wrapper.click();
    });
  });

  function closeAllPanels() {
    document
      .querySelectorAll('.brochure-panel')
      .forEach((p) => p.classList.remove('active'));
    document
      .querySelectorAll('.brochure-toggle img')
      .forEach((img) => (img.src = plusIcon));
  }

  function openPanel(item, panel, toggleImg) {
    panel.classList.add('active');
    toggleImg.src = minusIcon;

    // Scroll to heading (.brochure-item-wrapper), with header offset
    const heading = item.querySelector('.brochure-item-wrapper');
    if (heading) {
      setTimeout(() => {
        const headerOffset = 120; // adjust for your sticky header height
        const elementPosition =
          heading.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }, 200);
    }
  }
});
