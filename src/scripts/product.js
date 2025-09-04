import waterintake1 from "@/assets/img/image/waterintake/groundwater-banner.png";
import waterintake2 from "@/assets/img/image/waterintake/groundwater-banner.png";

document.addEventListener("DOMContentLoaded", () => {
  // Product logic
  // const products = {
  //   1: {
  //     title: 'Submersible groundwater pumps - SP',
  //     img: waterintake1,
  //     description: 'Detailed info about product A.'
  //   },
  //   2: {
  //     title: 'Submersible groundwater pumps - SP',
  //     img: waterintake2,
  //     description: 'Detailed info about product B.'
  //   }
  // };

  // const params = new URLSearchParams(window.location.search);
  // const id = params.get('id');
  // const product = products[id];
  // const titleEl = document.getElementById('product-title');
  // const imageEl = document.getElementById('product-image');
  // const descEl = document.getElementById('product-description');
  // const pageTitle = document.getElementById('title');

  // if (product) {
  //   titleEl.innerText = product.title;
  //   imageEl.src = product.img;
  //   descEl.innerText = product.description;
  // } else {
  //   pageTitle.innerText = 'Product Not Found';
  //   titleEl.style.display = 'none';
  //   imageEl.style.display = 'none';
  //   descEl.innerText = 'Sorry, no product found with this ID.';
  // }

  // Checkbox toggling logic
  const phoneCheckbox = document.getElementById("phoneselect");
  const emailCheckbox = document.getElementById("emailselect");
  const phoneInput = document.getElementById("phone");
  const emailInput = document.getElementById("email");
  const phoneLabel = document.getElementById("phonelabel");
  const emailLabel = document.getElementById("emaillabel");
  const phoneRequired = document.getElementById("phonerequired");
  const emailRequired = document.getElementById("emailrequired");

  const toggleInput = (checkbox, input) => {
    checkbox.addEventListener("change", () => {
      input.classList.toggle("d-none", !checkbox.checked);
      emailLabel.classList.toggle("d-none", !emailCheckbox.checked);
      phoneLabel.classList.toggle("d-none", !phoneCheckbox.checked);
      emailRequired.classList.toggle("d-none", !emailCheckbox.checked);
      phoneRequired.classList.toggle("d-none", !phoneCheckbox.checked);
      input.required = checkbox.checked;
    });
  };

  toggleInput(phoneCheckbox, phoneInput, phoneLabel);
  toggleInput(emailCheckbox, emailInput, emailLabel);
});
