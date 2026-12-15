(function () {
  "use strict";

  var root = document.documentElement;
  var themeToggle = document.getElementById("theme-toggle");
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');
  var menuBtn = document.getElementById("nav-menu-btn");
  var mobileDrawer = document.getElementById("mobile-drawer");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");
  var projectsStatus = document.getElementById("projects-status");
  var navLinks = document.querySelectorAll(".nav__links a, .mobile-drawer__links a");
  var footerYear = document.getElementById("footer-year");

  /* ------------------------------------------------------------------------
     Theme Handling (Light default, system-aware, persisted in localStorage)
     ------------------------------------------------------------------------ */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
    if (themeColorMeta) {
      themeColorMeta.setAttribute("content", theme === "dark" ? "#0d1116" : "#f8f9fa");
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
    });
  }

  if (window.matchMedia) {
    var mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystemThemeChange = function (event) {
      try {
        if (!localStorage.getItem("theme")) {
          applyTheme(event.matches ? "dark" : "light");
        }
      } catch (e) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", onSystemThemeChange);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(onSystemThemeChange);
    }
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function setDrawerOpen(isOpen) {
    if (!menuBtn || !mobileDrawer) return;
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.hidden = !isOpen;
  }

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener("click", function () {
      var isOpen = menuBtn.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900 && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Project Filtering
     ------------------------------------------------------------------------ */
  function filterProjects(category) {
    var visibleCount = 0;

    projectCards.forEach(function (card) {
      var raw = card.getAttribute("data-categories") || "";
      var categories = raw.split(/\s+/).filter(Boolean);
      var matches = category === "all" || categories.indexOf(category) !== -1;

      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (projectsStatus) {
      var label = category === "all" ? "all" : category.replace("-", " ");
      projectsStatus.textContent =
        "Showing " + visibleCount + " project" + (visibleCount === 1 ? "" : "s") + " in " + label + ".";
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var selected = btn.getAttribute("data-filter") || "all";

      filterButtons.forEach(function (other) {
        var active = other === btn;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", String(active));
      });

      filterProjects(selected);
    });
  });

  /* ------------------------------------------------------------------------
     Active Nav Link Highlighting & Scroll Reveal
     ------------------------------------------------------------------------ */
  var sections = document.querySelectorAll("main section[id]");

  if ("IntersectionObserver" in window && sections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var activeId = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            var isMatch = link.getAttribute("href") === "#" + activeId;
            link.classList.toggle("is-active", isMatch);
          });
        });
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll(".reveal");

  if (!prefersReducedMotion && "IntersectionObserver" in window && revealItems.length > 0) {
    root.classList.add("js-reveal");

    var revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealItems.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (footerYear) {
    footerYear.textContent = String(new Date().getFullYear());
  }
})();
