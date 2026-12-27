(function (Portfolio) {
  function initMockupTabs() {
    const mockupTabs = Array.from(document.querySelectorAll('.mockup-tab'));

    const mockupPanes = Array.from(document.querySelectorAll('.mockup-pane'));

    mockupTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');

        mockupTabs.forEach((currentTab) => {
          currentTab.setAttribute('aria-selected', currentTab === tab ? 'true' : 'false');
        });

        mockupPanes.forEach((pane) => {
          pane.hidden = pane.id !== targetId;
        });
      });
    });
  }

  function initCVModal() {
    const modal = document.getElementById('cv-modal');
    const openButton = document.getElementById('cv-open');
    const closeButton = document.getElementById('cv-close');

    if (!modal || !openButton || !closeButton) return;

    let previousFocus = null;

    function openModal() {
      previousFocus = document.activeElement;

      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      closeButton.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = '';

      if (previousFocus) {
        previousFocus.focus();
      }
    }

    openButton.addEventListener('click', openModal);

    modal.querySelectorAll('[data-cv-close]').forEach((element) => {
      element.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function initBackToTop() {
    const button = document.getElementById('back-to-top');

    if (!button) return;

    function updateVisibility() {
      button.hidden = window.scrollY <= window.innerHeight * 0.25;
    }

    window.addEventListener('scroll', updateVisibility, { passive: true });

    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });

    updateVisibility();
  }
  Portfolio.initInteractions = function () {
    initMockupTabs();
    initCVModal();
    initBackToTop();
  };
})(window.Portfolio);
