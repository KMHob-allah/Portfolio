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
    const footer = document.querySelector('.site-footer');

    if (!button || !footer) return;

    function updatePosition() {
      button.hidden = window.scrollY <= window.innerHeight * 0.25;

      if (button.hidden) return;

      const footerTop = footer.getBoundingClientRect().top;
      const gap = 16;
      const buttonHeight = button.offsetHeight;

      const defaultBottom = 24;
      const distanceFromFooter = window.innerHeight - footerTop + gap;
      const maxBottom = window.innerHeight - buttonHeight - gap;

      const bottom = Math.min(Math.max(defaultBottom, distanceFromFooter), maxBottom);

      button.style.bottom = `${bottom}px`;
    }

    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);

    button.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    });

    updatePosition();
  }
  Portfolio.initInteractions = function () {
    initMockupTabs();
    initCVModal();
    initBackToTop();
  };
})(window.Portfolio);
