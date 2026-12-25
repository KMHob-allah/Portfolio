(function (Portfolio) {
  const htmlEl = document.documentElement;

  function applyLanguage(lang) {
    const next = lang === "ar" ? "ar" : "en";

    htmlEl.setAttribute("lang", next);
    htmlEl.setAttribute("dir", next === "ar" ? "rtl" : "ltr");

    try {
      localStorage.setItem(Portfolio.STORAGE_LANG, next);
    } catch (_) {}

    const dict = Portfolio.translations[next];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");

      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    Portfolio.state.activeRoles = dict.roles_ticker;

    const tickerEl = document.getElementById("role-ticker-text");

    if (tickerEl) {
      tickerEl.textContent =
        Portfolio.state.activeRoles[
          Portfolio.state.tickerIndex % Portfolio.state.activeRoles.length
        ];
    }

    const langLabel = document.getElementById("lang-label");
    const themeLabel = document.getElementById("theme-label");

    if (langLabel) {
      langLabel.textContent = dict.lang_switch;
    }

    if (themeLabel) {
      const currentTheme = htmlEl.getAttribute("data-theme") || "dark";

      themeLabel.textContent =
        currentTheme === "dark" ? dict.theme_to_light : dict.theme_to_dark;
    }

    document.title =
      next === "ar"
        ? "خالد محمد حب الله | مطور ويب متكامل"
        : "Khaled Mohamed Hob-allah | Full-Stack Web Developer";
  }

  function initLanguage() {
    const savedLanguage = Portfolio.readStorage(Portfolio.STORAGE_LANG) || "en";

    applyLanguage(savedLanguage);

    const langBtn = document.getElementById("lang-toggle");

    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const current = htmlEl.getAttribute("lang") || "en";

        applyLanguage(current === "en" ? "ar" : "en");
      });
    }
  }

  Portfolio.applyLanguage = applyLanguage;
  Portfolio.initLanguage = initLanguage;
})(window.Portfolio);
