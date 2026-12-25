(function (Portfolio) {
  function initScrollEffects() {
    const progressBar = document.getElementById("scroll-progress");
    const geoStage = document.getElementById("geo-stage");

    let rafPending = false;

    function updateScrollEffects() {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;

      const ratio =
        max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;

      if (progressBar) {
        progressBar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }

      if (geoStage) {
        geoStage.style.setProperty("--sy", window.scrollY.toFixed(1) + "px");
      }

      rafPending = false;
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!rafPending) {
          rafPending = true;
          requestAnimationFrame(updateScrollEffects);
        }
      },
      { passive: true },
    );

    updateScrollEffects();
  }

  function initScrollSpyAndReveal() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));

    const navLinks = Array.from(
      document.querySelectorAll(".nav-links .nav-link"),
    );

    const revealEls = Array.from(document.querySelectorAll(".reveal"));

    function revealInViewFallback() {
      const vh = window.innerHeight || 900;

      revealEls.forEach((el) => {
        const rect = el.getBoundingClientRect();

        if (rect.top < vh * 0.96) {
          el.classList.add("is-visible");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute("id");

              navLinks.forEach((link) => {
                if (link.getAttribute("href") === "#" + id) {
                  link.setAttribute("aria-current", "page");
                } else {
                  link.removeAttribute("aria-current");
                }
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" },
      );

      sections.forEach((section) => {
        spyObserver.observe(section);
      });

      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 },
      );

      revealEls.forEach((el) => {
        revealObserver.observe(el);
      });

      window.setTimeout(revealInViewFallback, 350);
    } else {
      revealEls.forEach((el) => {
        el.classList.add("is-visible");
      });
    }
  }

  function initPointerEffects() {
    const geoStage = document.getElementById("geo-stage");

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) return;

    if (geoStage) {
      window.addEventListener(
        "pointermove",
        (event) => {
          const nx = event.clientX / Math.max(window.innerWidth, 1) - 0.5;

          const ny = event.clientY / Math.max(window.innerHeight, 1) - 0.5;

          geoStage.style.setProperty("--px", (nx * 36).toFixed(1) + "px");

          geoStage.style.setProperty("--py", (ny * 28).toFixed(1) + "px");
        },
        { passive: true },
      );
    }

    document.querySelectorAll(".card").forEach((card) => {
      const isTiltTarget =
        card.classList.contains("service-card") ||
        card.classList.contains("project-card");

      card.addEventListener(
        "pointermove",
        (event) => {
          const rect = card.getBoundingClientRect();

          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;

          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");

          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");

          if (isTiltTarget) {
            const rx = (0.5 - py) * 5;
            const ry = (px - 0.5) * 6;

            card.style.transform =
              "perspective(1000px) rotateX(" +
              rx.toFixed(2) +
              "deg) rotateY(" +
              ry.toFixed(2) +
              "deg) translateY(-3px)";
          }
        },
        { passive: true },
      );

      card.addEventListener("pointerleave", () => {
        if (isTiltTarget) {
          card.style.transform = "";
        }
      });
    });
  }

  function initRoleTicker() {
    const tickerEl = document.getElementById("role-ticker-text");

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!tickerEl || reducedMotion) return;

    Portfolio.state.roleTimer = window.setInterval(() => {
      const state = Portfolio.state;

      state.tickerIndex = (state.tickerIndex + 1) % state.activeRoles.length;

      tickerEl.classList.add("is-swapping");

      window.setTimeout(() => {
        tickerEl.textContent = state.activeRoles[state.tickerIndex];

        tickerEl.classList.remove("is-swapping");
      }, 220);
    }, 2800);
  }

  function initAnimations() {
    initScrollEffects();
    initScrollSpyAndReveal();
    initPointerEffects();
    initRoleTicker();
  }

  Portfolio.initAnimations = initAnimations;
})(window.Portfolio);
