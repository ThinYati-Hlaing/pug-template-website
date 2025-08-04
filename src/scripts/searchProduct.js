document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search-input');
  const items = document.querySelectorAll('.search-content-text');

  if (!searchInput || !items.length) return;

  searchInput.addEventListener('input', () => {
    const term = searchInput.value.toLowerCase().trim();

    items.forEach((item) => {
      const text = item.innerText.toLowerCase();
      item.style.display = text.includes(term) ? '' : 'none';
    });
  });
});
