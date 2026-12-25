(function (Portfolio) {
  function initCopyrightYear() {
    const yearEl = document.getElementById("copyright-year");

    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initCleanup() {
    window.addEventListener("beforeunload", () => {
      if (Portfolio.state.roleTimer !== null) {
        window.clearInterval(Portfolio.state.roleTimer);
      }
    });
  }

  function init() {
    initCopyrightYear();

    Portfolio.initTheme();
    Portfolio.initLanguage();
    Portfolio.initNavigation();
    Portfolio.initAnimations();
    Portfolio.initInteractions();

    initCleanup();
  }

  init();
})(window.Portfolio);
