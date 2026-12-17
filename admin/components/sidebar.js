/**
 * AdminSidebar — Collapsible desktop sidebar & mobile drawer navigation.
 */
window.AdminSidebar = (function () {
  "use strict";

  const STORAGE_KEY = "riki-admin-sidebar-collapsed";

  function init(options) {
    const opts = options || {};
    const shell = document.getElementById("admin-shell");
    const sidebar = document.getElementById("admin-sidebar");
    const backdrop = document.getElementById("admin-sidebar-backdrop");
    const desktopToggle = document.getElementById("sidebar-collapse-btn");
    const mobileToggle = document.getElementById("mobile-sidebar-toggle");
    const navButtons = document.querySelectorAll(".sidebar-nav-btn[data-tab]");
    const panels = document.querySelectorAll(".admin-panel");

    if (!shell || !sidebar) return null;

    let isCollapsed = false;
    try {
      isCollapsed = localStorage.getItem(STORAGE_KEY) === "true";
    } catch (e) {
      isCollapsed = false;
    }

    function applyDesktopCollapsed(collapsed) {
      isCollapsed = Boolean(collapsed);
      shell.classList.toggle("is-collapsed", isCollapsed);
      if (desktopToggle) {
        desktopToggle.setAttribute("aria-expanded", String(!isCollapsed));
        desktopToggle.setAttribute(
          "aria-label",
          isCollapsed ? "Expand sidebar" : "Collapse sidebar"
        );
        desktopToggle.setAttribute(
          "title",
          isCollapsed ? "Expand sidebar" : "Collapse sidebar"
        );
      }
      try {
        localStorage.setItem(STORAGE_KEY, String(isCollapsed));
      } catch (e) {
        // Ignore storage errors
      }
    }

    function setMobileOpen(open) {
      const isOpen = Boolean(open);
      sidebar.classList.toggle("is-mobile-open", isOpen);
      if (backdrop) {
        if (isOpen) backdrop.removeAttribute("hidden");
        else backdrop.setAttribute("hidden", "");
      }
      if (mobileToggle) {
        mobileToggle.setAttribute("aria-expanded", String(isOpen));
        mobileToggle.setAttribute(
          "aria-label",
          isOpen ? "Close sidebar menu" : "Open sidebar menu"
        );
      }
    }

    function setActiveTab(tabId) {
      navButtons.forEach((btn) => {
        const active = btn.getAttribute("data-tab") === tabId;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-current", active ? "page" : "false");
      });

      panels.forEach((panel) => {
        if (panel.id === `panel-${tabId}`) {
          panel.removeAttribute("hidden");
        } else {
          panel.setAttribute("hidden", "");
        }
      });

      if (typeof opts.onTabChange === "function") {
        opts.onTabChange(tabId);
      }
    }

    applyDesktopCollapsed(isCollapsed);

    if (desktopToggle) {
      desktopToggle.addEventListener("click", () => {
        applyDesktopCollapsed(!isCollapsed);
      });
    }

    if (mobileToggle) {
      mobileToggle.addEventListener("click", () => {
        const isOpen = sidebar.classList.contains("is-mobile-open");
        setMobileOpen(!isOpen);
      });
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => setMobileOpen(false));
    }

    navButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        if (tabId) setActiveTab(tabId);
        if (window.innerWidth <= 960) {
          setMobileOpen(false);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        sidebar.classList.contains("is-mobile-open")
      ) {
        setMobileOpen(false);
        if (mobileToggle) mobileToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) {
        setMobileOpen(false);
      }
    });

    return {
      setActiveTab,
      setMobileOpen,
    };
  }

  return { init };
})();
