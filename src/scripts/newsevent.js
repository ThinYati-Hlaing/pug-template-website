document.addEventListener('DOMContentLoaded', function () {
  const yearCheckbox = document.querySelector('#year');
  const yearDropdown = document.querySelector('#yearDropdown');

  if (yearCheckbox && yearDropdown) {
    // Ensure it's hidden initially
    yearDropdown.classList.add('hidden');

    yearCheckbox.addEventListener('change', function () {
      yearDropdown.classList.toggle('hidden', !this.checked);
    });
  }
});
