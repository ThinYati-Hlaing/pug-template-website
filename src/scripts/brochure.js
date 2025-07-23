// src/scripts/brochure.js

import plusIcon from '../assets/img/image/brochures/plus-icon.svg';
import minusIcon from '../assets/img/image/brochures/minus-icon.svg';

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.brochure-item').forEach((item) => {
    const toggleBtn = item.querySelector('.brochure-toggle');
    const toggleImg = toggleBtn?.querySelector('img');
    const panel = item.querySelector('.brochure-panel');

    if (!toggleBtn || !toggleImg || !panel) return;

    // Set initial icon
    toggleImg.src = plusIcon;

    toggleBtn.addEventListener('click', () => {
      const isOpen = panel.classList.toggle('active');
      toggleImg.src = isOpen ? minusIcon : plusIcon;
    });
  });
});
