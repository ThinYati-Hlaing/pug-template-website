document.addEventListener('DOMContentLoaded', () => {
  // Set initial state: Myanmar active, show filled icon
  document.querySelectorAll('.country').forEach((country) => {
    const radiobtn = country.querySelector('.radiobtn');
    const radiofillbtn = country.querySelector('.radiofillbtn');
    if (country.dataset.country === 'myanmar') {
      country.classList.add('active');
      if (radiobtn) radiobtn.style.display = 'none';
      if (radiofillbtn) radiofillbtn.style.display = 'inline';
    } else {
      country.classList.remove('active');
      if (radiobtn) radiobtn.style.display = 'inline';
      if (radiofillbtn) radiofillbtn.style.display = 'none';
    }
  });

  // Toggle icons on click
  document.querySelectorAll('.country').forEach((country) => {
    country.addEventListener('click', function () {
      document.querySelectorAll('.country').forEach((c) => {
        c.classList.remove('active');
        const rb = c.querySelector('.radiobtn');
        const rfb = c.querySelector('.radiofillbtn');
        if (rb) rb.style.display = 'inline';
        if (rfb) rfb.style.display = 'none';
      });
      this.classList.add('active');
      const rb = this.querySelector('.radiobtn');
      const rfb = this.querySelector('.radiofillbtn');
      if (rb) rb.style.display = 'none';
      if (rfb) rfb.style.display = 'inline';
    });
  });
});
