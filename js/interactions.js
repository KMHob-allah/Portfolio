(function (Portfolio) {
  function initMockupTabs() {
    const mockupTabs = Array.from(document.querySelectorAll(".mockup-tab"));

    const mockupPanes = Array.from(document.querySelectorAll(".mockup-pane"));

    mockupTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetId = tab.getAttribute("aria-controls");

        mockupTabs.forEach((currentTab) => {
          currentTab.setAttribute(
            "aria-selected",
            currentTab === tab ? "true" : "false",
          );
        });

        mockupPanes.forEach((pane) => {
          pane.hidden = pane.id !== targetId;
        });
      });
    });
  }

  Portfolio.initInteractions = function () {
    initMockupTabs();
  };
})(window.Portfolio);
