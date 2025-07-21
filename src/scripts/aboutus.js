document.addEventListener('DOMContentLoaded', () => {
  const myanmar = document.querySelector('.country[data-country="myanmar"]');
  if (myanmar) {
    myanmar.classList.add('active');
  }

  document.querySelectorAll('.country').forEach((country) => {
    country.addEventListener('click', function () {
      document
        .querySelectorAll('.country')
        .forEach((c) => c.classList.remove('active'));
      this.classList.add('active');
    });
  });
});
