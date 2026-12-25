(function (Portfolio) {
  const htmlEl = document.documentElement;

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {}
  }

  function applyTheme(theme) {
    const next = theme === "light" ? "light" : "dark";

    htmlEl.setAttribute("data-theme", next);
    writeStorage(Portfolio.STORAGE_THEME, next);

    const lang = htmlEl.getAttribute("lang") === "ar" ? "ar" : "en";
    const themeIcon = document.getElementById("theme-icon");
    const themeBtn = document.getElementById("theme-toggle");

    if (themeIcon) {
      themeIcon.textContent = next === "dark" ? "☀" : "☾";
    }

    if (themeBtn) {
      const label =
        next === "dark"
          ? Portfolio.translations[lang].theme_to_light
          : Portfolio.translations[lang].theme_to_dark;

      themeBtn.setAttribute("aria-label", label);
      themeBtn.setAttribute("title", label);
    }
  }

  function initTheme() {
    const savedTheme = readStorage(Portfolio.STORAGE_THEME) || "dark";

    applyTheme(savedTheme);

    const themeBtn = document.getElementById("theme-toggle");

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const current = htmlEl.getAttribute("data-theme") || "dark";

        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  Portfolio.readStorage = readStorage;
  Portfolio.applyTheme = applyTheme;
  Portfolio.initTheme = initTheme;
})(window.Portfolio);
