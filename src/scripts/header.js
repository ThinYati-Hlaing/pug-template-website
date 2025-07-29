document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
    el.classList.remove("show");
  });
  const topHeader = document.querySelector(".top-header-bar");
  const navbar = document.querySelector(".navbar");
  const icon = document.getElementById("search-icon");
  const dropdown = icon?.closest("li")?.querySelector(".search-dropdown");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      topHeader.classList.add("top-header-hidden");
      navbar.classList.add("navbar-scrolled");
    } else {
      const anyOpenDropdown = [...document.querySelectorAll(".dropdown")].some(
        (d) =>
          d.classList.contains("show") &&
          !d.classList.contains("top-header-dropdown")
      );
      if (!anyOpenDropdown) {
        topHeader.classList.remove("top-header-hidden");
        navbar.classList.remove("navbar-scrolled");
      }
    }
  });

  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    dropdown.addEventListener("show.bs.dropdown", () => {
      if (!dropdown.classList.contains("top-header-dropdown")) {
        topHeader.classList.add("top-header-hidden");
        navbar.classList.add("navbar-scrolled");
      }
    });

    dropdown.addEventListener("hide.bs.dropdown", () => {
      const anyOpenDropdown = [...document.querySelectorAll(".dropdown")].some(
        (d) =>
          d.classList.contains("show") &&
          !d.classList.contains("top-header-dropdown")
      );
      if (window.scrollY <= 80 && !anyOpenDropdown) {
        topHeader.classList.remove("top-header-hidden");
        navbar.classList.remove("navbar-scrolled");
      }
    });
  });

  if (icon && dropdown) {
    icon.addEventListener("click", function (e) {
      e.preventDefault(); // prevents form or link behavior

      document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
        el.classList.remove("show");
      });

      dropdown.style.display =
        dropdown.style.display === "block" ? "none" : "block";
    });
  }
  document.addEventListener("click", function (e) {
    // Close dropdown if clicked outside
    if (
      !e.target.closest(".search-dropdown") &&
      !e.target.closest("#search-icon")
    ) {
      document.querySelectorAll(".search-dropdown").forEach((el) => {
        el.style.display = "none";
      });
    }
  });
  // Level 1 → Level 2
  document.querySelectorAll(".submenu-title").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");

      container
        .querySelectorAll(".submenu-panel, .submenu-panel2, .submenu-panel3")
        .forEach((p) => (p.style.display = "none"));

      const panel = container.querySelector(`#${targetId}`);
      if (panel) panel.style.display = "block";
    });
  });

  // Level 2 → Level 3
  document.querySelectorAll(".submenu-title2").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");

      container
        .querySelectorAll(".submenu-panel2, .submenu-panel3")
        .forEach((p) => (p.style.display = "none"));

      const panel2 = container.querySelector(`#${targetId}`);
      if (panel2) panel2.style.display = "block";
    });
  });

  // Level 3 → Level 4
  document.querySelectorAll(".submenu-title3").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");

      container
        .querySelectorAll(".submenu-panel3")
        .forEach((p) => (p.style.display = "none"));

      const panel3 = container.querySelector(`#${targetId}`);
      if (panel3) panel3.style.display = "block";
    });
  });

  // Default: Show only first of Level 1 (submenu-panel)
  document.querySelectorAll(".submenu-panels").forEach((container) => {
    const first = container.querySelector(".submenu-panel");
    if (first) first.style.display = "block";
  });
});
