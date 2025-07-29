const totalDots = 4;

document.addEventListener("DOMContentLoaded", function () {
  const swiper = new Swiper(".mySwiper", {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 30,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
      renderBullet: function (index, className) {
        if (index < totalDots) {
          return `<span class="${className} custom-dot" data-dot-index="${index}"></span>`;
        }
        return "";
      },
    },
    on: {
      init: function () {
        updateCustomDots(this.realIndex);
      },
      slideChange: function () {
        updateCustomDots(this.realIndex);
      },
    },
  });

  function updateCustomDots(realIndex) {
    const dots = document.querySelectorAll(".swiper-pagination .custom-dot");
    const activeIndex = realIndex % totalDots;
    dots.forEach((dot, i) => {
      dot.classList.toggle(
        "swiper-pagination-bullet-active",
        i === activeIndex
      );
    });
  }
});
