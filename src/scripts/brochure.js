import plusIcon from '../assets/img/image/brochures/plus-icon.svg';
import minusIcon from '../assets/img/image/brochures/minus-icon.svg';

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get('category');

  // ✅ Handle download icon click (only preview, no auto-download)
  document.querySelectorAll('.download-icon').forEach((icon) => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent accordion toggle
      const fileUrl = icon.getAttribute('data-file');

      if (fileUrl) {
        // Just open in a new tab
        window.open(fileUrl, '_blank');
      } else {
        console.warn('No file URL found.');
      }
    });
  });

  // ✅ Accordion toggle logic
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

    if (selectedCategory && categoryText === selectedCategory) {
      panel.classList.add('active');
      toggleImg.src = minusIcon;
    }

    wrapper.addEventListener('click', () => {
      const isOpen = panel.classList.toggle('active');
      toggleImg.src = isOpen ? minusIcon : plusIcon;
    });

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      wrapper.click();
    });
  });
});
