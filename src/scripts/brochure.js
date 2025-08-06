document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const selectedCategory = params.get('category');

  // Download handler
  document.querySelectorAll('.download-icon').forEach((icon) => {
    icon.addEventListener('click', (e) => {
      e.stopPropagation();
      const fileUrl = icon.getAttribute('data-file');
      if (fileUrl) window.open(fileUrl, '_blank');
    });
  });

  // Accordion handler
  document.querySelectorAll('.brochure-item').forEach((item) => {
    const wrapper = item.querySelector('.brochure-item-wrapper');
    const panel = item.querySelector('.brochure-panel');
    const categorySpan = wrapper?.querySelector('.brochure-icon span');

    if (!wrapper || !panel) return;

    // Open from URL param
    if (
      selectedCategory &&
      categorySpan?.textContent?.trim() === selectedCategory
    ) {
      openPanel(item, panel);
    }

    wrapper.addEventListener('click', () => {
      const isOpen = panel.classList.contains('active');
      closeAllPanels();
      if (!isOpen) openPanel(item, panel);
    });
  });

  function closeAllPanels() {
    document.querySelectorAll('.brochure-item').forEach((item) => {
      item.classList.remove('active');
    });
    document
      .querySelectorAll('.brochure-panel')
      .forEach((p) => p.classList.remove('active'));
  }

  function openPanel(item, panel) {
    panel.classList.add('active');
    item.classList.add('active');
    scrollToHeading(item);
  }

  function scrollToHeading(item) {
    const heading = item.querySelector('.brochure-item-wrapper');
    if (heading) {
      setTimeout(() => {
        const headerOffset = 100;
        const elementPosition =
          heading.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }, 200);
    }
  }
});
