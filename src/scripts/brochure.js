// Toggle brochure content for each item
document.querySelectorAll('.brochure-toggle').forEach(function (toggle) {
  const content = toggle.parentElement.querySelector(
    '.brochure-content-wrapper'
  );
  toggle.addEventListener('click', function () {
    if (content.style.display === 'none' || content.style.display === '') {
      content.style.display = 'block';
      toggle.innerHTML =
        '<img src="image/brochures/minus-icon.svg" alt="collapse">';
    } else {   
      content.style.display = 'none';
      toggle.innerHTML =
        '<img src="image/brochures/plus-icon.svg" alt="expand">';
    }
  });
  // Set initial icon
  toggle.innerHTML = '<img src="image/brochures/plus-icon.svg" alt="expand">';
});
