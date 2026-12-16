(function () {
  "use strict";

  const THEME_STORAGE_KEY = "riki-dev-theme";
  const SITE_CONTENT_CACHE_KEY = "riki-portfolio-site-content";

  const SOCIAL_ICONS = {
    github:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>',
    linkedin:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
    tiktok:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    whatsapp:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/></svg>',
    instagram:
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zm4.25 4.25a5 5 0 1 1 0 10a5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7zm5.25-.88a1.13 1.13 0 1 1-2.26 0a1.13 1.13 0 0 1 2.26 0z"/></svg>',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSocialLinks(containerId, socials) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(socials)) return;

    container.innerHTML = socials
      .map(
        (item) =>
          `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="${escapeHtml(item.label)}">${SOCIAL_ICONS[item.id] || ""}</a>`
      )
      .join("");
  }

  function renderHeroStack(heroStack) {
    const container = document.getElementById("hero-stack-grid");
    if (!container || !Array.isArray(heroStack)) return;

    container.innerHTML = heroStack
      .map(
        (item) =>
          `<div class="stack-chip"><span class="stack-code" aria-hidden="true">${escapeHtml(item.code)}</span><span>${escapeHtml(item.name)}</span></div>`
      )
      .join("");
  }

  function renderSkillGroups(skillGroups) {
    const container = document.getElementById("skills-bento-grid");
    if (!container || !Array.isArray(skillGroups)) return;

    container.innerHTML = skillGroups
      .map(
        (group) => `
          <div class="skill-group">
            <h4 class="skill-group-title">${escapeHtml(group.category)}</h4>
            <div class="skill-icon-grid">
              ${group.items
                .map((skill) => {
                  const item =
                    typeof skill === "string" ? { name: skill, icon: "" } : skill;
                  const invertCls = item.invertOnDark
                    ? " skill-icon-invert-dark"
                    : "";
                  return `
                    <div
                      class="skill-icon-tile"
                      tabindex="0"
                      role="img"
                      aria-label="${escapeHtml(item.name)}"
                      data-tooltip="${escapeHtml(item.name)}"
                      title="${escapeHtml(item.name)}"
                    >
                      <img
                        src="${escapeHtml(item.icon)}"
                        alt="${escapeHtml(item.name)}"
                        width="28"
                        height="28"
                        loading="lazy"
                        decoding="async"
                        class="skill-icon-img${invertCls}"
                      >
                    </div>
                  `;
                })
                .join("")}
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderProjectThumbnail(project) {
    const thumb = project.thumbnail || {};
    if (project.thumbnail_url) {
      return `
        <img
          src="${escapeHtml(project.thumbnail_url)}"
          alt="${escapeHtml(project.title)}"
          width="1200"
          height="750"
          loading="lazy"
          decoding="async"
        >
      `;
    }
    if (thumb.fallback) {
      const webpSource = thumb.webp
        ? `<source srcset="${escapeHtml(thumb.webp)}" type="image/webp">`
        : "";
      return `
        <picture>
          ${webpSource}
          <img
            src="${escapeHtml(thumb.fallback)}"
            alt="${escapeHtml(thumb.alt || project.title)}"
            width="${Number(thumb.width) || 1200}"
            height="${Number(thumb.height) || 750}"
            loading="lazy"
            decoding="async"
          >
        </picture>
      `;
    }

    const mockupType = project.mockup_type || thumb.mockupType;
    if (mockupType === "portfolio") {
      return `
        <div class="mockup-thumb mockup-thumb--portfolio" role="img" aria-label="${escapeHtml(thumb.alt || project.title)}">
          <div class="mockup-window">
            <div class="mockup-dots" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="mockup-portfolio-body">
              <div class="mockup-lines">
                <div class="mockup-bar mockup-bar--accent"></div>
                <div class="mockup-bar mockup-bar--title"></div>
                <div class="mockup-bar"></div>
                <div class="mockup-bar mockup-bar--short"></div>
              </div>
              <div class="mockup-avatar-box"></div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="mockup-thumb mockup-thumb--taskapp" role="img" aria-label="${escapeHtml(thumb.alt || project.title)}">
        <div class="mockup-window">
          <div class="mockup-dots" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="mockup-kanban" aria-hidden="true">
            <div class="mockup-col">
              <div class="mockup-col-head"></div>
              <div class="mockup-task-card"></div>
              <div class="mockup-task-card"></div>
            </div>
            <div class="mockup-col">
              <div class="mockup-col-head"></div>
              <div class="mockup-task-card"></div>
            </div>
            <div class="mockup-col">
              <div class="mockup-col-head"></div>
              <div class="mockup-task-card"></div>
              <div class="mockup-task-card"></div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderProjectButton(label, url, variantClass, isExternal, extraClass) {
    const sizeCls = extraClass != null ? extraClass : "btn-sm";
    if (!url) {
      return `<span class="btn ${sizeCls} ${variantClass}" aria-disabled="true" title="Link coming soon">${escapeHtml(label)} (Soon)</span>`;
    }
    const externalAttrs = isExternal
      ? ' target="_blank" rel="noopener noreferrer"'
      : "";
    return `<a href="${escapeHtml(url)}"${externalAttrs} class="btn ${sizeCls} ${variantClass}">${escapeHtml(label)}</a>`;
  }

  let currentProjectsList = [];
  let activeProjectCategory = "All";
  let projectModalLastTrigger = null;
  let projectModalCloseTimer = null;
  let projectInteractionsBound = false;
  let lenisInstance = null;
  let projectsGridInViewCleanup = null;

  function hasMotionLib() {
    return Boolean(
      window.Motion &&
        typeof window.Motion.animate === "function" &&
        typeof window.Motion.inView === "function" &&
        typeof window.Motion.stagger === "function"
    );
  }

  function bindMotionCardHover(card, isProjectCard) {
    if (!hasMotionLib() || !card || card.dataset.motionHoverBound === "true") {
      return;
    }
    card.dataset.motionHoverBound = "true";
    const { animate } = window.Motion;

    const thumbMedia = isProjectCard
      ? card.querySelector(".project-thumb img, .project-thumb .mockup-thumb")
      : null;
    const detailCue = isProjectCard
      ? card.querySelector(".project-detail-cue")
      : null;

    function onEnter() {
      animate(
        card,
        isProjectCard ? { y: -8, scale: 1.012 } : { y: -5, scale: 1.006 },
        { type: "spring", stiffness: 380, damping: 25, mass: 0.7 }
      );
      if (thumbMedia) {
        animate(
          thumbMedia,
          { scale: 1.065 },
          { type: "spring", stiffness: 300, damping: 26 }
        );
      }
      if (detailCue) {
        animate(
          detailCue,
          { opacity: 1, y: 0 },
          { type: "spring", stiffness: 420, damping: 28 }
        );
      }
    }

    function onLeave() {
      animate(
        card,
        { y: 0, scale: 1 },
        { type: "spring", stiffness: 340, damping: 26 }
      );
      if (thumbMedia) {
        animate(
          thumbMedia,
          { scale: 1 },
          { type: "spring", stiffness: 300, damping: 26 }
        );
      }
      if (detailCue) {
        animate(
          detailCue,
          { opacity: 0, y: 8 },
          { duration: 0.22, ease: "easeOut" }
        );
      }
    }

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointerleave", onLeave);
    card.addEventListener("focusin", onEnter);
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) {
        onLeave();
      }
    });
  }

  function animateProjectCardsWithMotion(immediate) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !hasMotionLib()) return;

    const cards = Array.from(grid.querySelectorAll(".project-card"));
    if (!cards.length) return;

    const { animate, inView, stagger } = window.Motion;

    cards.forEach((card) => {
      bindMotionCardHover(card, true);
      card.style.opacity = "0";
      card.style.transform = "translateY(32px) scale(0.96)";
    });

    if (typeof projectsGridInViewCleanup === "function") {
      projectsGridInViewCleanup();
      projectsGridInViewCleanup = null;
    }

    const runEntrance = () => {
      animate(
        cards,
        { opacity: [0, 1], y: [32, 0], scale: [0.96, 1] },
        {
          delay: stagger(0.08),
          type: "spring",
          stiffness: 270,
          damping: 24,
          mass: 0.8,
        }
      );
    };

    const rect = grid.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0;

    if (immediate || alreadyVisible) {
      runEntrance();
    } else {
      projectsGridInViewCleanup = inView(
        grid,
        () => {
          runEntrance();
        },
        { amount: 0.12 }
      );
    }
  }

  function openProjectModal(project, triggerEl) {
    const modal = document.getElementById("project-detail-modal");
    if (!modal || !project) return;

    window.clearTimeout(projectModalCloseTimer);
    projectModalLastTrigger = triggerEl || document.activeElement;

    const mediaEl = document.getElementById("project-modal-media");
    const catEl = document.getElementById("project-modal-category");
    const titleEl = document.getElementById("project-modal-title");
    const descEl = document.getElementById("project-modal-desc");
    const techEl = document.getElementById("project-modal-tech");
    const actionsEl = document.getElementById("project-modal-actions");

    if (mediaEl) mediaEl.innerHTML = renderProjectThumbnail(project);
    if (catEl) catEl.textContent = project.category || "Project";
    if (titleEl) titleEl.textContent = project.title || "";
    if (descEl) descEl.textContent = project.description || "";
    if (techEl) {
      techEl.innerHTML = (Array.isArray(project.tech) ? project.tech : [])
        .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
        .join("");
    }
    if (actionsEl) {
      const isLiveExternal =
        Boolean(project.liveUrl) && !project.liveUrl.startsWith("#");
      actionsEl.innerHTML = `
        ${renderProjectButton("Live Demo", project.liveUrl, "btn-primary", isLiveExternal, "")}
        ${renderProjectButton("GitHub", project.githubUrl, "btn-secondary", true, "")}
      `;
    }

    document.body.classList.add("modal-open");
    if (lenisInstance) lenisInstance.stop();
    modal.removeAttribute("hidden");
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        modal.classList.add("is-open");
      });
    });

    const closeBtn = document.getElementById("project-modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-detail-modal");
    if (!modal || modal.hidden) return;

    modal.classList.remove("is-open");
    document.body.classList.remove("modal-open");
    if (lenisInstance) lenisInstance.start();

    window.clearTimeout(projectModalCloseTimer);
    projectModalCloseTimer = window.setTimeout(() => {
      modal.setAttribute("hidden", "");
      if (
        projectModalLastTrigger &&
        typeof projectModalLastTrigger.focus === "function"
      ) {
        projectModalLastTrigger.focus();
      }
      projectModalLastTrigger = null;
    }, 300);
  }

  function bindProjectInteractions() {
    if (projectInteractionsBound) return;
    projectInteractionsBound = true;

    const grid = document.getElementById("projects-grid");
    const modal = document.getElementById("project-detail-modal");
    const closeBtn = document.getElementById("project-modal-close");

    if (grid) {
      grid.addEventListener("click", (event) => {
        const actionEl = event.target.closest(".project-links a, .project-links span");
        if (actionEl) {
          event.stopPropagation();
          return;
        }
        const card = event.target.closest(".project-card");
        if (!card) return;
        const pid = card.getAttribute("data-project-id");
        const project = currentProjectsList.find((p) => String(p.id) === String(pid));
        if (project) openProjectModal(project, card);
      });

      grid.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (event.target.closest(".project-links")) return;
        const card = event.target.closest(".project-card");
        if (!card) return;
        event.preventDefault();
        const pid = card.getAttribute("data-project-id");
        const project = currentProjectsList.find((p) => String(p.id) === String(pid));
        if (project) openProjectModal(project, card);
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closeProjectModal);
    }

    if (modal) {
      modal.addEventListener("click", (event) => {
        if (event.target.hasAttribute("data-close-project-modal")) {
          closeProjectModal();
        }
      });

      const actionsEl = document.getElementById("project-modal-actions");
      if (actionsEl) {
        actionsEl.addEventListener("click", (event) => {
          const anchor = event.target.closest("a");
          if (anchor && (anchor.getAttribute("href") || "").startsWith("#")) {
            closeProjectModal();
          }
        });
      }
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeProjectModal();
      }
    });
  }

  function renderProjects(projects, activeCategory, isFilterSwitch) {
    const grid = document.getElementById("projects-grid");
    if (!grid || !Array.isArray(projects)) return;

    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((p) => p.category === activeCategory);

    grid.innerHTML = filtered
      .map((project, idx) => {
        const projectId = project.id != null ? project.id : `proj-${idx}`;
        const isLiveExternal =
          Boolean(project.liveUrl) && !project.liveUrl.startsWith("#");
        return `
          <article
            class="project-card"
            data-project-id="${escapeHtml(projectId)}"
            tabindex="0"
            role="button"
            aria-haspopup="dialog"
            aria-label="View details for ${escapeHtml(project.title)}"
          >
            <div class="project-thumb">
              <span class="project-category-badge">${escapeHtml(project.category)}</span>
              ${renderProjectThumbnail(project)}
              <span class="project-detail-cue" aria-hidden="true">Lihat Detail &nearr;</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-desc">${escapeHtml(project.description)}</p>
              <div class="project-footer">
                <div class="project-tech" aria-label="Technologies used">
                  ${project.tech
                    .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                    .join("")}
                </div>
                <div class="project-links">
                  ${renderProjectButton("Live Demo", project.liveUrl, "btn-primary", isLiveExternal)}
                  ${renderProjectButton("GitHub", project.githubUrl, "btn-secondary", true)}
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    animateProjectCardsWithMotion(Boolean(isFilterSwitch));
    if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
      window.ScrollTrigger.refresh();
    }
  }

  function initProjectFilters(categories, projects) {
    const filterContainer = document.getElementById("project-filters");
    if (!filterContainer || !Array.isArray(categories)) return;

    currentProjectsList = Array.isArray(projects)
      ? projects.map((p, idx) =>
          p.id != null ? p : Object.assign({ id: `proj-${idx}` }, p)
        )
      : [];
    if (!categories.includes(activeProjectCategory)) {
      activeProjectCategory = "All";
    }

    function renderFilterButtons() {
      filterContainer.innerHTML = categories
        .map((cat) => {
          const isActive = cat === activeProjectCategory;
          return `<button type="button" class="filter-btn${isActive ? " active" : ""}" data-category="${escapeHtml(cat)}" aria-pressed="${isActive}">${escapeHtml(cat)}</button>`;
        })
        .join("");
    }

    renderFilterButtons();
    renderProjects(currentProjectsList, activeProjectCategory, false);
    bindProjectInteractions();

    if (!filterContainer.dataset.bound) {
      filterContainer.dataset.bound = "true";
      filterContainer.addEventListener("click", (event) => {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;
        activeProjectCategory = btn.getAttribute("data-category") || "All";
        renderFilterButtons();
        renderProjects(currentProjectsList, activeProjectCategory, true);
      });
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    const themeMeta = document.querySelector('meta[name="theme-color"]');

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (themeMeta) {
        themeMeta.setAttribute("content", theme === "light" ? "#f5f7fb" : "#0b0d12");
      }
      if (btn) {
        const isLight = theme === "light";
        btn.setAttribute(
          "aria-label",
          isLight ? "Switch to dark mode" : "Switch to light mode"
        );
        btn.setAttribute("aria-pressed", String(isLight));
      }
    }

    const current =
      document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current);

    if (!btn) return;
    btn.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (e) {
        // Ignore storage restrictions
      }
    });
  }

  function initNavigation() {
    const header = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function setMenuOpen(open) {
      if (!hamburger || !mobileMenu) return;
      hamburger.setAttribute("aria-expanded", String(open));
      hamburger.setAttribute(
        "aria-label",
        open ? "Close navigation menu" : "Open navigation menu"
      );
      if (open) {
        mobileMenu.removeAttribute("hidden");
      } else {
        mobileMenu.setAttribute("hidden", "");
      }
    }

    if (hamburger && mobileMenu) {
      hamburger.addEventListener("click", () => {
        const isOpen = hamburger.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isOpen);
      });

      mobileMenu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (
          event.key === "Escape" &&
          hamburger.getAttribute("aria-expanded") === "true"
        ) {
          setMenuOpen(false);
          hamburger.focus();
        }
      });

      window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
          setMenuOpen(false);
        }
      });
    }

    function updateHeaderBorder() {
      if (!header) return;
      header.classList.toggle("scrolled", window.scrollY > 12);
      if (window.scrollY < 120) {
        setActiveNav("home");
      }
    }

    function setActiveNav(sectionId) {
      navLinks.forEach((link) => {
        const matches = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("active", matches);
        if (matches) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    updateHeaderBorder();
    window.addEventListener("scroll", updateHeaderBorder, { passive: true });

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveNav(entry.target.id);
            }
          });
        },
        {
          rootMargin: "-35% 0px -55% 0px",
          threshold: 0,
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }
  }

  let typingTimerId = null;
  let activeTypingKey = "";

  function normalizePhrases(input) {
    if (Array.isArray(input)) {
      return input.map((p) => String(p).trim()).filter(Boolean);
    }
    if (typeof input === "string") {
      return input
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
    }
    return [];
  }

  function initTypingEffect(rawPhrases) {
    const el = document.getElementById("typing-text");
    const list = normalizePhrases(rawPhrases);
    const phrases = list.length
      ? list
      : ["Web Developer", "Frontend Developer", "UI-Focused Builder"];
    if (!el) return;

    const nextKey = phrases.join("|");
    if (nextKey === activeTypingKey && typingTimerId !== null) {
      return;
    }
    activeTypingKey = nextKey;
    window.clearTimeout(typingTimerId);
    typingTimerId = null;

    if (phrases.length === 1) {
      el.textContent = phrases[0];
      return;
    }

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    el.textContent = "";

    function tick() {
      const current = phrases[phraseIdx];

      if (isDeleting) {
        charIdx -= 1;
        el.textContent = current.slice(0, charIdx);
      } else {
        charIdx += 1;
        el.textContent = current.slice(0, charIdx);
      }

      let delay = isDeleting ? 42 : 78;

      if (!isDeleting && charIdx === current.length) {
        isDeleting = true;
        delay = 1700;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        delay = 320;
      }

      typingTimerId = window.setTimeout(tick, delay);
    }

    typingTimerId = window.setTimeout(tick, 260);
  }

  function initLenisSmoothScroll() {
    if (typeof window.Lenis !== "function") return;

    lenisInstance = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      lenisInstance.on("scroll", window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (time) => {
        lenisInstance.raf(time);
        window.requestAnimationFrame(raf);
      };
      window.requestAnimationFrame(raf);
    }

    document.addEventListener("click", (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor || !lenisInstance) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      event.preventDefault();
      lenisInstance.scrollTo(target, { offset: -84, duration: 1.15 });
    });
  }

  function animateHeadingWords(el, newRawText) {
    if (!el || !window.gsap || !window.ScrollTrigger) return;

    window.gsap.registerPlugin(window.ScrollTrigger);

    if (el._wordTrigger) {
      el._wordTrigger.kill();
      el._wordTrigger = null;
    }

    const text = (
      newRawText != null
        ? String(newRawText)
        : el.dataset.rawHeading || el.textContent || ""
    )
      .replace(/\s+/g, " ")
      .trim();

    if (!text) return;
    el.dataset.rawHeading = text;
    el.setAttribute("aria-label", text);

    const words = text.split(" ");
    el.innerHTML = words
      .map(
        (word) =>
          `<span class="gsap-word-mask" aria-hidden="true"><span class="gsap-word">${escapeHtml(word)}</span></span>`
      )
      .join(" ");

    const wordNodes = el.querySelectorAll(".gsap-word");
    const tween = window.gsap.fromTo(
      wordNodes,
      { yPercent: 115, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.72,
        ease: "power3.out",
        stagger: 0.055,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      }
    );

    el._wordTrigger = tween.scrollTrigger;
  }

  function initGsapWordHeadings() {
    if (!window.gsap || !window.ScrollTrigger) return;
    window.gsap.registerPlugin(window.ScrollTrigger);

    document
      .querySelectorAll(".section-header.reveal, .section-header-row.reveal")
      .forEach((headerEl) => {
        headerEl.classList.add("is-visible");
      });

    document.querySelectorAll(".section-title").forEach((heading) => {
      animateHeadingWords(heading);
    });
  }

  function initMotionCards() {
    if (!hasMotionLib()) return;
    document.documentElement.classList.add("motion-ready");

    const { animate, inView, stagger } = window.Motion;

    const heroPanel = document.querySelector(".hero-stack-panel");
    if (heroPanel) {
      bindMotionCardHover(heroPanel, false);
      animate(
        heroPanel,
        { opacity: [0, 1], y: [24, 0], scale: [0.97, 1] },
        { type: "spring", stiffness: 260, damping: 24, delay: 0.12 }
      );
    }

    const setupCardGroupEntrance = (containerSelector, cardSelector) => {
      const container = document.querySelector(containerSelector);
      if (!container) return;
      const cards = Array.from(container.querySelectorAll(cardSelector));
      if (!cards.length) return;

      cards.forEach((card) => {
        card.classList.remove("reveal");
        bindMotionCardHover(card, false);
        card.style.opacity = "0";
        card.style.transform = "translateY(32px) scale(0.97)";
      });

      inView(
        container,
        () => {
          animate(
            cards,
            { opacity: [0, 1], y: [32, 0], scale: [0.97, 1] },
            {
              delay: stagger(0.09),
              type: "spring",
              stiffness: 260,
              damping: 24,
              mass: 0.8,
            }
          );
        },
        { amount: 0.14 }
      );
    };

    setupCardGroupEntrance(".bento-grid", ".bento-card");
    setupCardGroupEntrance(".contact-grid", ".contact-card");
    animateProjectCardsWithMotion(false);
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (items.length === 0) return;

    const motionActive = hasMotionLib();
    const gsapActive = Boolean(window.gsap && window.ScrollTrigger);

    const targets = Array.from(items).filter((el) => {
      if (
        motionActive &&
        (el.classList.contains("bento-card") ||
          el.classList.contains("contact-card"))
      ) {
        return false;
      }
      if (
        gsapActive &&
        (el.classList.contains("section-header") ||
          el.classList.contains("section-header-row"))
      ) {
        el.classList.add("is-visible");
        return false;
      }
      return true;
    });

    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function setText(id, value) {
    if (!value) return;
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function applySiteContent(content) {
    if (!content) return;

    if ("hero_greeting" in content) {
      const eyebrowEl = document.getElementById("hero-eyebrow");
      const greetingEl = document.getElementById("hero-greeting-text");
      const greetingText = String(content.hero_greeting || "").trim();
      if (greetingEl) greetingEl.textContent = greetingText;
      if (eyebrowEl) {
        if (greetingText) {
          eyebrowEl.removeAttribute("hidden");
        } else {
          eyebrowEl.setAttribute("hidden", "");
        }
      }
    }
    setText("hero-tagline", content.hero_tagline);
    if (content.about_heading) {
      const aboutHeadingEl = document.getElementById("about-heading");
      if (aboutHeadingEl) {
        if (window.gsap && window.ScrollTrigger) {
          animateHeadingWords(aboutHeadingEl, content.about_heading);
          window.ScrollTrigger.refresh();
        } else {
          aboutHeadingEl.textContent = content.about_heading;
        }
      }
    }
    setText("about-bio-1", content.about_bio_1);
    setText("about-bio-2", content.about_bio_2);
    setText("about-profile-name", content.profile_name);
    if (content.profile_role) {
      setText("about-profile-role", content.profile_role);
      setText("about-fact-role", content.profile_role);
    }
    setText("about-fact-location", content.profile_location);
    setText("about-fact-status", content.profile_availability);
    setText("contact-card-title", content.contact_title);
    setText("contact-card-desc", content.contact_desc);
    setText("contact-location", content.profile_location);

    if (content.cv_url) {
      ["mobile-cv-btn", "contact-cv-btn"].forEach((id) => {
        const link = document.getElementById(id);
        if (link) link.href = content.cv_url;
      });
    }

    if (content.email) {
      const mailBtn = document.getElementById("contact-email-btn");
      const mailLink = document.getElementById("contact-email-link");
      if (mailBtn) mailBtn.href = `mailto:${content.email}`;
      if (mailLink) {
        mailLink.href = `mailto:${content.email}`;
        mailLink.textContent = content.email;
      }
    }

    if (content.whatsapp_url) {
      const waBtn = document.getElementById("contact-wa-btn");
      const waLink = document.getElementById("contact-wa-link");
      if (waBtn) waBtn.href = content.whatsapp_url;
      if (waLink) waLink.href = content.whatsapp_url;
    }

    if (content.phone_display) {
      setText("contact-wa-link", content.phone_display);
    }

    if (content.about_photo_url) {
      const pic = document.getElementById("about-photo-picture");
      if (pic) {
        const img = document.createElement("img");
        img.id = "about-photo-img";
        img.src = content.about_photo_url;
        img.alt = `Portrait photo of ${content.profile_name || "Riki Teguh Maulana"}`;
        img.width = 720;
        img.height = 1045;
        img.loading = "lazy";
        img.decoding = "async";
        pic.innerHTML = "";
        pic.appendChild(img);
      }
    }

    if (Array.isArray(content.typing_phrases) && content.typing_phrases.length) {
      initTypingEffect(content.typing_phrases);
    }
  }

  async function hydrateFromSupabase() {
    if (
      typeof window.createPortfolioSupabaseClient !== "function" ||
      typeof window.isSupabaseConfigured !== "function" ||
      !window.isSupabaseConfigured()
    ) {
      return;
    }

    const client = window.createPortfolioSupabaseClient();
    if (!client) return;

    try {
      const [{ data: contentRow, error: contentErr }, { data: projectRows, error: projErr }] =
        await Promise.all([
          client.from("site_content").select("*").eq("id", "main").maybeSingle(),
          client
            .from("projects")
            .select("*")
            .order("sort_order", { ascending: true })
            .order("created_at", { ascending: false }),
        ]);

      if (!contentErr && contentRow) {
        applySiteContent(contentRow);
        try {
          localStorage.setItem(
            SITE_CONTENT_CACHE_KEY,
            JSON.stringify(contentRow)
          );
        } catch (e) {
          // Ignore storage quota errors
        }
      }

      if (!projErr && Array.isArray(projectRows) && projectRows.length > 0) {
        const normalized = projectRows.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category || "Web App",
          description: p.description || "",
          thumbnail_url: p.thumbnail_url || null,
          mockup_type: p.mockup_type || null,
          tech: Array.isArray(p.tech) ? p.tech : [],
          liveUrl: p.live_url || null,
          githubUrl: p.github_url || null,
        }));

        const categories = ["All"].concat(
          Array.from(new Set(normalized.map((p) => p.category).filter(Boolean)))
        );
        initProjectFilters(categories, normalized);
      }
    } catch (err) {
      console.warn("Supabase hydration skipped:", err);
    }
  }

  function applyCachedSiteContent() {
    try {
      const raw = localStorage.getItem(SITE_CONTENT_CACHE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        applySiteContent(parsed);
      }
    } catch (e) {
      // Ignore invalid cache
    }
  }

  function initInteractiveStardust() {
    const canvas = document.getElementById("stardust-canvas");
    if (!canvas || typeof canvas.getContext !== "function") return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: 135,
    };

    function createParticle() {
      const tintRoll = Math.random();
      let tint = "neutral";
      if (tintRoll > 0.92) tint = "rose";
      else if (tintRoll > 0.85) tint = "cyan";

      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42 - 0.08,
        pushX: 0,
        pushY: 0,
        radius: 0.7 + Math.random() * 1.25,
        alpha: 0.28 + Math.random() * 0.58,
        phase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.015 + Math.random() * 0.025,
        tint,
      };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(
        165,
        Math.max(65, Math.floor((width * height) / 11000))
      );

      if (particles.length < targetCount) {
        while (particles.length < targetCount) {
          particles.push(createParticle());
        }
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.phase += p.twinkleSpeed;
        const twinkle = 0.72 + 0.28 * Math.sin(p.phase);

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const maxR = pointer.radius;

          if (distSq > 0.01 && distSq < maxR * maxR) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / maxR) * 2.6;
            p.pushX += (dx / dist) * force;
            p.pushY += (dy / dist) * force;
          }
        }

        p.x += p.vx + p.pushX;
        p.y += p.vy + p.pushY;

        p.pushX *= 0.88;
        p.pushY *= 0.88;

        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        else if (p.y > height + 12) p.y = -12;

        const drawAlpha = isLight
          ? p.alpha * 0.42 * twinkle
          : p.alpha * twinkle;

        if (p.tint === "rose") {
          ctx.fillStyle = `rgba(251, 113, 133, ${drawAlpha.toFixed(3)})`;
        } else if (p.tint === "cyan") {
          ctx.fillStyle = isLight
            ? `rgba(14, 165, 233, ${drawAlpha.toFixed(3)})`
            : `rgba(56, 189, 248, ${drawAlpha.toFixed(3)})`;
        } else {
          ctx.fillStyle = isLight
            ? `rgba(13, 17, 23, ${drawAlpha.toFixed(3)})`
            : `rgba(255, 255, 255, ${drawAlpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(step);
    }

    function startLoop() {
      if (rafId === null && !document.hidden) {
        rafId = window.requestAnimationFrame(step);
      }
    }

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    }, { passive: true });

    window.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    window.addEventListener("blur", () => {
      pointer.active = false;
    });

    window.addEventListener("touchmove", (e) => {
      if (e.touches && e.touches[0]) {
        pointer.x = e.touches[0].clientX;
        pointer.y = e.touches[0].clientY;
        pointer.active = true;
      }
    }, { passive: true });

    window.addEventListener("touchend", () => {
      pointer.active = false;
    }, { passive: true });

    window.addEventListener("resize", resize, { passive: true });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    resize();
    startLoop();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const data = window.PORTFOLIO_DATA || {};

    applyCachedSiteContent();
    initInteractiveStardust();
    initLenisSmoothScroll();

    renderSocialLinks("hero-socials", data.socials);
    renderSocialLinks("contact-socials", data.socials);
    renderHeroStack(data.heroStack);
    renderSkillGroups(data.skillGroups);

    initThemeToggle();
    initNavigation();
    initTypingEffect(data.profile && data.profile.typingPhrases);
    initGsapWordHeadings();
    initMotionCards();
    initProjectFilters(data.projectCategories, data.projects);
    initScrollReveal();
    hydrateFromSupabase();
  });
})();
