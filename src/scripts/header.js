import { disableScroll, enableScroll } from "./disableScroll";
import { getClosestSiblingWithClass } from "./getClosestSiblingWithClass";
import searchWhite from '../assets/img/icons/search-white.svg';
import searchDark from '../assets/img/icons/search-black.svg';

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
    el.classList.remove("show");
  });
  const topHeader = document.querySelector(".top-header-bar");
  const logoContainer = document.querySelector(".logo-container");
  const navbar = document.querySelector(".navbar");
  const icon = document.querySelectorAll(".search-icon");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      topHeader.classList.add("top-header-hidden");
      logoContainer.classList.add("logo-container-hidden");
      navbar.classList.add("navbar-scrolled");
      navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
        eachSearchBtn.querySelector("img").src = searchDark;
      })
      navbar.querySelectorAll("li").forEach((eachLi) => {
        eachLi.classList.remove("align-items-start");
        eachLi.classList.add("align-items-center");
        eachLi.querySelectorAll(".second_menu").forEach((eachSecondMenu) => {
          eachSecondMenu.classList.remove("gradient-hover-underline");
          eachSecondMenu.classList.add("gradient-hover");
        });
      });
      const activeEl = document.activeElement;
      if (
        topHeader.contains(activeEl) &&
        activeEl instanceof HTMLElement
      ) {
        activeEl.blur();
      }
    } else {
      const anyOpenDropdown = [...document.querySelectorAll(".dropdown")].some(
        (d) =>
          d.classList.contains("show") &&
          !d.classList.contains("top-header-dropdown")
      );
      if (!anyOpenDropdown) {
        topHeader.classList.remove("top-header-hidden");
        logoContainer.classList.remove("logo-container-hidden");
        navbar.classList.remove("navbar-scrolled");
        navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
          eachSearchBtn.querySelector("img").src = searchWhite;
        })
        navbar.querySelectorAll("li").forEach((eachLi) => {
          eachLi.querySelectorAll(".second_menu").forEach((eachSecondMenu) => {
            eachSecondMenu.classList.add("gradient-hover-underline");
            eachSecondMenu.classList.remove("gradient-hover");
          });
        });
      }
      document.querySelectorAll(".dropdown-menu").forEach((eachDropdown) => {
        eachDropdown?.classList.remove("show");
      })
    }
  });

  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    dropdown.addEventListener("show.bs.dropdown", () => {
      if (!dropdown.classList.contains("top-header-dropdown")) {
        topHeader.classList.add("top-header-hidden");
        logoContainer.classList.add("logo-container-hidden");
        navbar.classList.add("navbar-scrolled");
        navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
          eachSearchBtn.querySelector("img").src = searchDark;
        })
        navbar.querySelectorAll("li").forEach((eachLi) => {
          eachLi.querySelectorAll(".second_menu").forEach((eachSecondMenu) => {
            eachSecondMenu.classList.remove("gradient-hover-underline");
            eachSecondMenu.classList.add("gradient-hover");
          });
        });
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
        logoContainer.classList.remove("logo-container-hidden");
        navbar.classList.remove("navbar-scrolled");
        navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
          eachSearchBtn.querySelector("img").src = searchWhite;
        })
        navbar.querySelectorAll("li").forEach((eachLi) => {
          eachLi.querySelectorAll(".second_menu").forEach((eachSecondMenu) => {
            eachSecondMenu.classList.remove("gradient-hover-underline");
            eachSecondMenu.classList.add("gradient-hover");
          });
        });
      }
    });
  });

  if (icon?.length > 0) {
    icon?.forEach((eachIcon) => {
      eachIcon.addEventListener("click", function (e) {
        console.log("clicked")
        e.preventDefault(); // prevents form or link behavior

        document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
          el.classList.remove("show");
        });
        const dropdown = getClosestSiblingWithClass(eachIcon, 'search-dropdown');
        if (dropdown) {
          const isVisible = dropdown.style.display === "block";

          if (isVisible) {
            enableScroll();
            dropdown.style.display = "none";

          } else {
            disableScroll();
            dropdown.style.display = "block";

          }
        }
      });
    });
  }
  document.addEventListener("click", function (e) {
    // Close dropdown if clicked outside
    if (
      !e.target.closest(".search-dropdown") &&
      !e.target.closest(".search-button")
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

  const hamburger = document.querySelector("#HamburgerMenu");
  const openHamburgerIcon = document.querySelector(".openHamburgerIcon");
  const closeHamburgerIcon = document.querySelector(".closeHamburgerIcon");
  const drawer = document.querySelector("#drawer");
  const closeDrawerBtn = document.querySelector("#close-drawer-button");
  const scrollable = drawer.querySelector(".overflow-y-scroll");
  const htmlbody = document.querySelector("body");

  if (hamburger && drawer) {
    hamburger.addEventListener("click", function () {
      // Toggle drawer visibility using class or transform
      drawer.classList.toggle("open");

      // Optional: Add inline toggle
      if (drawer.classList.contains("open")) {
        disableScroll()
        document.body.style.overflow = 'hidden';
        openHamburgerIcon.classList.remove("d-block");
        openHamburgerIcon.classList.add("d-none");

        closeHamburgerIcon.classList.remove("d-none");
        closeHamburgerIcon.classList.add("d-block");
        drawer.style.transform = "translateX(0)";


        if (scrollable) {
          scrollable.setAttribute("tabindex", "-1"); // make it focusable
          scrollable.focus();
        }
      } else {
        enableScroll()
        document.body.style.overflow = '';
        closeHamburgerIcon.classList.remove("d-block");
        closeHamburgerIcon.classList.add("d-none");

        openHamburgerIcon.classList.remove("d-none");
        openHamburgerIcon.classList.add("d-block");
        drawer.style.transform = "translateX(100%)";

        if (scrollable && document.activeElement === scrollable) {
          scrollable.blur();
        }
      }
    });
  }
  if (closeDrawerBtn && drawer) {
    closeDrawerBtn.addEventListener("click", function () {
      enableScroll()
      // Toggle drawer visibility using class or transform
      drawer.classList.toggle("close");

      // Optional: Add inline toggle
      if (drawer.classList.contains("close")) {
        drawer.style.transform = "translateX(0)";
      } else {
        drawer.style.transform = "translateX(100%)";
      }
    });
  }


  window.addEventListener('resize', () => {
    const width = window.innerWidth;
    console.log('Screen width is now:', width);

    if (width >= 768) {
      enableScroll()
      closeHamburgerIcon.classList.remove("d-block");
      closeHamburgerIcon.classList.add("d-none");

      openHamburgerIcon.classList.remove("d-none");
      openHamburgerIcon.classList.add("d-block");
      drawer.style.transform = "translateX(100%)";
    }
  });

  //mobile menu
  document.querySelectorAll('button.first-mobile-menu').forEach(button => {
    button.addEventListener('click', (event) => {
      const isActive = event.currentTarget.classList.contains('active');
      const icon = event.currentTarget.querySelector('i');
      const submenus = event.currentTarget.nextElementSibling
      if (isActive) {
        event.currentTarget.classList.remove('active');
        if (icon) {
          icon.classList.remove('fa-minus');
          icon.classList.add('fa-plus');
        }
        if (submenus) {
          submenus?.classList.remove('d-flex');
          submenus?.classList.add('d-none');
        }
      } else {
        event.currentTarget.classList.add('active');
        if (icon) {
          icon.classList.remove('fa-plus');
          icon.classList.add('fa-minus');
        }
        if (submenus) {
          submenus?.classList.add('d-flex');
          submenus?.classList.remove('d-none');
        }
      }
    });
  });
  document.querySelectorAll('button.mobile-menu').forEach(button => {
    button.addEventListener('click', (event) => {
      const isActive = event.currentTarget.classList.contains('active');
      const icon = event.currentTarget.querySelector('i');
      const submenus = event.currentTarget.nextElementSibling
      if (isActive) {
        event.currentTarget.classList.remove('active');
        if (icon) {
          icon.classList.remove('fa-minus');
          icon.classList.add('fa-plus');
        }
        if (submenus) {
          submenus?.classList.remove('d-flex');
          submenus?.classList.add('d-none');
        }
      } else {
        event.currentTarget.classList.add('active');
        if (icon) {
          icon.classList.remove('fa-plus');
          icon.classList.add('fa-minus');
        }
        if (submenus) {
          submenus?.classList.add('d-flex');
          submenus?.classList.remove('d-none');
        }
      }
    });
  });

});