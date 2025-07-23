document.addEventListener('DOMContentLoaded', () => {
  const stack = document.querySelector('.image-stack');
  if (!stack) return;

  const images = Array.from(stack.querySelectorAll('img'));

  function applyStack() {
    const last = images.pop();
    images.unshift(last);

    images.forEach((img, index) => {
      img.classList.remove('front', 'middle', 'back');

      if (index === 0) img.classList.add('front');
      else if (index === 1) img.classList.add('middle');
      else if (index === 2) img.classList.add('back');
    });
  }

  applyStack(); // initial
  setInterval(applyStack, 3500);
});
