import { disableScroll, enableScroll } from "./disableScroll";
import { getClosestSiblingWithClass } from "./getClosestSiblingWithClass";
import searchWhite from "../assets/img/icons/search-white.svg";
import searchDark from "../assets/img/icons/search-black.svg";

let anyMenuState = "closed";
function setMenuState(state) {
  if (state === "opened" || state === "closed") {
    anyMenuState = state;
  } else {
    throw new Error("State must be 'opened' or 'closed'");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
    el.classList.remove("show");
  });
  const searchIcon = document.querySelectorAll(".search-icon");

  async function headerToggle(value = "default") {
    const topHeader = document.querySelector(".top-header-bar");
    const logoContainer = document.querySelector(".logo-container");
    const navbar = document.querySelector(".navbar");

    const allowed = new Set(["default", "scrolled"]);
    if (allowed.has(value)) {
      if (value === "scrolled") {
        topHeader.classList.add("top-header-hidden");
        if (window.innerWidth >= 768) {
          logoContainer.classList.add("logo-container-hidden");
        }
        navbar.classList.add("navbar-scrolled");
        navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
          eachSearchBtn.querySelector("img").src = searchDark;
        });
        navbar.querySelectorAll("li").forEach((eachLi) => {
          eachLi.classList.remove("align-items-start");
          eachLi.classList.add("align-items-center");
        });
        document.querySelectorAll(".nav-link.show").forEach((eachNavLink) => {
          eachNavLink?.classList.remove("show");
          eachNavLink?.nextElementSibling?.classList?.remove("show")
        });
        document.querySelectorAll(
          `.submenu-title > a.active, .submenu-title2 > a.active, 
          .submenu-title3 > a.active, .submenu-panel.active,
          .submenu-panel2.active, .submenu-panel3.active`
        ).forEach((el) => {
          el.classList.remove("active");
        });
        const activeEl = document.activeElement;
        if (topHeader.contains(activeEl) && activeEl instanceof HTMLElement) {
          activeEl.blur();
        }
      } else {
        const anyOpenDropdown = [
          ...document.querySelectorAll(".dropdown"),
        ].some(
          (d) =>
            d.classList.contains("show") &&
            !d.classList.contains("top-header-dropdown")
        );
        if (!anyOpenDropdown) {
          topHeader.classList.remove("top-header-hidden");
          if (window.innerWidth >= 768) {
            logoContainer.classList.remove("logo-container-hidden");
          }
          navbar.classList.remove("navbar-scrolled");
          navbar.querySelectorAll(".search-button").forEach((eachSearchBtn) => {
            eachSearchBtn.querySelector("img").src = searchWhite;
          });
        }
        document.querySelectorAll(".dropdown-menu").forEach((eachDropdown) => {
          eachDropdown?.classList.remove("show");
        });
        document.activeElement.blur();
        console.log("document.activeElement.blur();");
      }
    }
  }

  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      headerToggle("scrolled");
    } else {
      if (anyMenuState === "closed") {
        headerToggle("default");
      }
    }
  });

  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    if (dropdown.classList.contains("top-header-dropdown")) {
      console.log("It contains the class!");
    } else {
      dropdown.addEventListener("show.bs.dropdown", () => {
        setMenuState("opened");
        console.log("show.bs.dropdown");
        headerToggle("scrolled");
      });

      dropdown.addEventListener("hide.bs.dropdown", () => {
        console.log("hide.bs.dropdown");
        if (window.scrollY > 80) {
          headerToggle("scrolled");
        } else {
          if (anyMenuState === "closed") {
            headerToggle("default");
          }
        }
        setMenuState("closed");
      });
    }
  });

  if (searchIcon?.length > 0) {
    searchIcon?.forEach((eachIcon) => {
      eachIcon.addEventListener("click", function (e) {
        console.log("clicked");
        e.preventDefault();

        document.querySelectorAll(".dropdown-menu.show").forEach((el) => {
          el.classList.remove("show");
        });
        const dropdown = getClosestSiblingWithClass(
          eachIcon,
          "search-dropdown"
        );
        if (dropdown) {
          const isVisible = dropdown.style.display === "block";
          if (isVisible) {
            enableScroll();
            setMenuState("closed");
            if (window.scrollY > 80) {
              headerToggle("scrolled");
            } else {
              if (anyMenuState === "closed") {
                headerToggle("default");
              }
            }
            dropdown.style.display = "none";
          } else {
            disableScroll();
            setMenuState("opened");
            headerToggle("scrolled");
            dropdown.style.display = "block";
          }
        }
      });
    });
  }
  document.addEventListener("click", function (e) {
    if (
      !e.target.closest(".search-dropdown") &&
      !e.target.closest(".search-button")
    ) {
      document.querySelectorAll(".search-dropdown").forEach((el) => {
        setMenuState("closed");
        // if (window.scrollY > 80) {
        //   headerToggle("scrolled")
        // } else {
        //   if (anyMenuState === "closed") {
        //     headerToggle("default")
        //   }
        // }
        el.style.display = "none";
      });
    }
  });
  // Level 1 → Level 2
  document.querySelectorAll(".submenu-title").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");
      document.querySelectorAll(".submenu-title > a.active").forEach((el) => {
        el.classList.remove("active");
      })
      this.querySelector("a").classList.add("active");

      container
        .querySelectorAll(".submenu-panel, .submenu-panel2, .submenu-panel3")
        .forEach((p) => (p.classList.remove("active")));

      const panel = container.querySelector(`#${targetId}`);
      if (panel) panel.classList.add("active");
    });
  });

  // Level 2 → Level 3
  document.querySelectorAll(".submenu-title2").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");
      document.querySelectorAll(".submenu-title2 > a.active").forEach((el) => {
        el.classList.remove("active");
      })
      this.querySelector("a").classList.add("active");

      container
        .querySelectorAll(".submenu-panel2, .submenu-panel3")
        .forEach((p) => (p.classList.remove("active")));

      const panel2 = container.querySelector(`#${targetId}`);
      if (panel2) panel2.classList.add("active");;
    });
  });

  // Level 3 → Level 4
  document.querySelectorAll(".submenu-title3").forEach((el) => {
    el.addEventListener("mouseenter", function () {
      const targetId = this.getAttribute("data-target");
      const container = this.closest(".dropdown-menu");
      document.querySelectorAll(".submenu-title3 > a.active").forEach((el) => {
        el.classList.remove("active");
      })
      this.querySelector("a").classList.add("active");

      container
        .querySelectorAll(".submenu-panel3")
        .forEach((p) => (p.classList.remove("active")));

      const panel3 = container.querySelector(`#${targetId}`);
      if (panel3) panel3.classList.add("active");;
    });
  });

  // Default: Show only first of Level 1 (submenu-panel)
  document.querySelectorAll(".submenu-panels").forEach((container) => {
    const first = container.querySelector(".submenu-panel");
    if (first) first.classList.add("active");;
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
        disableScroll();
        document.body.style.overflow = "hidden";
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
        enableScroll();
        document.body.style.overflow = "";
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
      enableScroll();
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

  //handle hamburger on resize
  window.addEventListener("resize", () => {
    const width = window.innerWidth;
    console.log("Screen width is now:", width);

    if (width >= 768) {
      enableScroll();
      closeHamburgerIcon.classList.remove("d-block");
      closeHamburgerIcon.classList.add("d-none");

      openHamburgerIcon.classList.remove("d-none");
      openHamburgerIcon.classList.add("d-block");
      drawer.style.transform = "translateX(100%)";
    }
  });

  //mobile menu
  document.querySelectorAll("button.first-mobile-menu").forEach((button) => {
    button.addEventListener("click", (event) => {
      const isActive = event.currentTarget.classList.contains("active");
      const icon = event.currentTarget.querySelector("i");
      const submenus = event.currentTarget.nextElementSibling;
      if (isActive) {
        event.currentTarget.classList.remove("active");
        if (icon) {
          icon.classList.remove("fa-minus");
          icon.classList.add("fa-plus");
        }
        if (submenus) {
          submenus?.classList.remove("d-flex");
          submenus?.classList.add("d-none");
        }
      } else {
        event.currentTarget.classList.add("active");
        if (icon) {
          icon.classList.remove("fa-plus");
          icon.classList.add("fa-minus");
        }
        if (submenus) {
          submenus?.classList.add("d-flex");
          submenus?.classList.remove("d-none");
        }
      }
    });
  });

  //mobile hamburger button icon handled
  document.querySelectorAll("button.mobile-menu").forEach((button) => {
    button.addEventListener("click", (event) => {
      const isActive = event.currentTarget.classList.contains("active");
      const icon = event.currentTarget.querySelector("i");
      const submenus = event.currentTarget.nextElementSibling;
      if (isActive) {
        event.currentTarget.classList.remove("active");
        if (icon) {
          icon.classList.remove("fa-minus");
          icon.classList.add("fa-plus");
        }
        if (submenus) {
          submenus?.classList.remove("d-flex");
          submenus?.classList.add("d-none");
        }
      } else {
        event.currentTarget.classList.add("active");
        if (icon) {
          icon.classList.remove("fa-plus");
          icon.classList.add("fa-minus");
        }
        if (submenus) {
          submenus?.classList.add("d-flex");
          submenus?.classList.remove("d-none");
        }
      }
    });
  });
});
