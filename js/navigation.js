(function (Portfolio) {
  function initNavigation() {
    const menuBtn = document.getElementById("menu-toggle");
    const drawer = document.getElementById("mobile-drawer");

    if (!menuBtn || !drawer) return;

    function closeDrawer() {
      drawer.classList.remove("is-open");
      drawer.classList.add("is-closed");

      menuBtn.setAttribute("aria-expanded", "false");

      window.setTimeout(() => {
        if (menuBtn.getAttribute("aria-expanded") === "false") {
          drawer.hidden = true;
        }
      }, 240);
    }

    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeDrawer();
      } else {
        drawer.hidden = false;

        requestAnimationFrame(() => {
          drawer.classList.remove("is-closed");
          drawer.classList.add("is-open");
        });

        menuBtn.setAttribute("aria-expanded", "true");
      }
    });

    document.querySelectorAll(".mobile-link").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });

    // Close drawer when clicking outside
    document.addEventListener("click", (event) => {
      const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

      if (
        isOpen &&
        !drawer.contains(event.target) &&
        !menuBtn.contains(event.target)
      ) {
        closeDrawer();
      }
    });

    // Close drawer when switching to desktop layout
    window.addEventListener("resize", () => {
      if (
        window.innerWidth >= 1024 &&
        menuBtn.getAttribute("aria-expanded") === "true"
      ) {
        closeDrawer();
      }
    });
  }

  Portfolio.initNavigation = initNavigation;
})(window.Portfolio);
