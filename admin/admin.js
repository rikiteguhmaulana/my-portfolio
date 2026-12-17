(function () {
  "use strict";

  const THEME_STORAGE_KEY = "riki-dev-theme";
  const SITE_CONTENT_CACHE_KEY = "riki-portfolio-site-content";
  const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
  const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

  const state = {
    supabase: null,
    session: null,
    siteContent: null,
    projects: [],
    toastTimer: null,
    sidebar: null,
    jobTracker: null,
  };

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message, type) {
    const toast = document.getElementById("admin-toast");
    if (!toast) return;
    toast.textContent = message;
    toast.className = `admin-toast ${
      type === "error" ? "admin-toast--error" : "admin-toast--success"
    }`;
    toast.removeAttribute("hidden");
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => {
      toast.setAttribute("hidden", "");
    }, 3500);
  }

  function initThemeToggle() {
    const btn = document.getElementById("admin-theme-toggle");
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

    applyTheme(document.documentElement.getAttribute("data-theme") || "dark");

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
        // Ignore storage errors
      }
    });
  }

  function initNavigation() {
    if (window.AdminSidebar) {
      state.sidebar = window.AdminSidebar.init();
    }
    if (window.JobTracker) {
      state.jobTracker = window.JobTracker.init({
        getSupabaseClient: () => state.supabase,
        showToast,
      });
    }
  }

  function validateImageFile(file) {
    if (!file) return "Please select an image file.";
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return "Unsupported image format. Please use JPG, PNG, or WebP.";
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return "Image is too large. Maximum file size is 5 MB.";
    }
    return null;
  }

  async function uploadImageToStorage(file, folder) {
    const errMsg = validateImageFile(file);
    if (errMsg) throw new Error(errMsg);

    const bucket =
      (window.SUPABASE_CONFIG && window.SUPABASE_CONFIG.storageBucket) ||
      "portfolio-media";
    const ext = (file.name.split(".").pop() || "webp").toLowerCase().replace(/[^a-z0-9]/g, "");
    const safeName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const filePath = `${folder}/${safeName}`;

    const { error: uploadError } = await state.supabase.storage
      .from(bucket)
      .upload(filePath, file, { cacheControl: "3600", upsert: true });

    if (uploadError) throw uploadError;

    const { data } = state.supabase.storage.from(bucket).getPublicUrl(filePath);
    if (!data || !data.publicUrl) {
      throw new Error("Uploaded image, but failed to obtain public URL.");
    }
    return data.publicUrl;
  }

  function getDefaultContent() {
    const d = window.PORTFOLIO_DATA || {};
    const p = d.profile || {};
    return {
      hero_greeting: "",
      hero_tagline:
        p.tagline ||
        "Transforming concepts into interactive realities, one project at a time",
      typing_phrases: p.typingPhrases || [
        "Web Developer",
        "Frontend Developer",
        "UI-Focused Builder",
      ],
      cv_url:
        p.cvUrl ||
        "https://drive.google.com/file/d/1HyKs_mSvoVvG-9qEbCGtXUZhVkcSSu3R/view?usp=drive_link",
      about_heading: "Crafting reliable, user-centered web experiences",
      about_bio_1:
        "I am Riki Teguh Maulana, a Web Developer dedicated to building engaging, accessible, and functional web applications using modern frontend and backend technologies.",
      about_bio_2:
        "I believe thoughtful software should be clear, fast, and valuable to real users. Every project is an opportunity to refine engineering craft and solve practical problems cleanly.",
      about_photo_url: "",
      profile_name: p.name || "Riki Teguh Maulana",
      profile_role: p.role || "Web Developer",
      profile_location: p.location || "Majalengka, West Java",
      profile_availability: p.availability || "Open for collaborations",
      contact_title: "Let's build something together",
      contact_desc:
        "I am always open to discussing web development projects, collaborations, and new opportunities. Reach out directly or grab a copy of my CV.",
      email: p.email || "rikiteguh.m22@gmail.com",
      phone_display: p.phoneDisplay || "+62 877-4011-563",
      whatsapp_url: p.whatsappUrl || "https://wa.me/6287740111563",
    };
  }

  function fillContentForm(row) {
    const c = Object.assign({}, getDefaultContent(), row || {});
    state.siteContent = c;

    document.getElementById("field-hero-greeting").value = c.hero_greeting || "";
    document.getElementById("field-typing-phrases").value = Array.isArray(
      c.typing_phrases
    )
      ? c.typing_phrases.join(", ")
      : "";
    document.getElementById("field-hero-tagline").value = c.hero_tagline || "";
    document.getElementById("field-cv-url").value = c.cv_url || "";

    document.getElementById("field-about-heading").value = c.about_heading || "";
    document.getElementById("field-about-bio-1").value = c.about_bio_1 || "";
    document.getElementById("field-about-bio-2").value = c.about_bio_2 || "";
    document.getElementById("field-profile-name").value = c.profile_name || "";
    document.getElementById("field-profile-role").value = c.profile_role || "";
    document.getElementById("field-profile-location").value =
      c.profile_location || "";
    document.getElementById("field-profile-availability").value =
      c.profile_availability || "";

    document.getElementById("field-contact-title").value = c.contact_title || "";
    document.getElementById("field-contact-desc").value = c.contact_desc || "";
    document.getElementById("field-email").value = c.email || "";
    document.getElementById("field-phone").value = c.phone_display || "";
    document.getElementById("field-whatsapp-url").value = c.whatsapp_url || "";

    const photoPreview = document.getElementById("about-photo-preview");
    const photoUrlInput = document.getElementById("about-photo-url-input");
    const activePhoto = c.about_photo_url || "/assets/profile.webp";
    if (photoPreview) photoPreview.src = activePhoto;
    if (photoUrlInput) photoUrlInput.value = c.about_photo_url || "";
  }

  function renderAdminProjectThumb(project) {
    if (project.thumbnail_url) {
      const src = project.thumbnail_url.startsWith("http") ||
        project.thumbnail_url.startsWith("/")
        ? project.thumbnail_url
        : `/${project.thumbnail_url}`;
      return `<img src="${escapeHtml(src)}" alt="${escapeHtml(project.title)}">`;
    }
    if (project.mockup_type === "portfolio") {
      return `
        <div class="mockup-thumb mockup-thumb--portfolio">
          <div class="mockup-window">
            <div class="mockup-dots"><span></span><span></span><span></span></div>
            <div class="mockup-portfolio-body">
              <div class="mockup-lines">
                <div class="mockup-bar mockup-bar--accent"></div>
                <div class="mockup-bar mockup-bar--title"></div>
                <div class="mockup-bar"></div>
              </div>
              <div class="mockup-avatar-box"></div>
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="mockup-thumb mockup-thumb--taskapp">
        <div class="mockup-window">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <div class="mockup-kanban">
            <div class="mockup-col"><div class="mockup-col-head"></div><div class="mockup-task-card"></div></div>
            <div class="mockup-col"><div class="mockup-col-head"></div><div class="mockup-task-card"></div></div>
            <div class="mockup-col"><div class="mockup-col-head"></div><div class="mockup-task-card"></div></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderAdminProjects() {
    const list = document.getElementById("admin-projects-list");
    if (!list) return;

    if (!state.projects.length) {
      list.innerHTML =
        '<div class="admin-card"><p class="admin-muted">No projects yet. Click "+ Add Project" to create one.</p></div>';
      return;
    }

    list.innerHTML = state.projects
      .map((p) => {
        const techList = Array.isArray(p.tech) ? p.tech : [];
        return `
          <article class="admin-project-card" data-project-id="${escapeHtml(p.id)}">
            <div class="admin-project-thumb">
              <span class="project-category-badge">${escapeHtml(p.category)}</span>
              ${renderAdminProjectThumb(p)}
            </div>
            <div class="admin-project-body">
              <div class="admin-project-meta">
                <h3 class="admin-project-title">${escapeHtml(p.title)}</h3>
                <span class="admin-muted admin-small">#${Number(p.sort_order) || 0}</span>
              </div>
              <p class="project-desc">${escapeHtml(p.description)}</p>
              <div class="project-tech">
                ${techList
                  .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
                  .join("")}
              </div>
              <div class="admin-project-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-action="edit" data-id="${escapeHtml(p.id)}">
                  Edit
                </button>
                <button type="button" class="btn btn-sm btn-danger" data-action="delete" data-id="${escapeHtml(p.id)}">
                  Delete
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  async function loadDashboardData() {
    if (!state.supabase) return;

    const [{ data: contentRow, error: contentErr }, { data: projectRows, error: projErr }] =
      await Promise.all([
        state.supabase
          .from("site_content")
          .select("*")
          .eq("id", "main")
          .maybeSingle(),
        state.supabase
          .from("projects")
          .select("*")
          .order("sort_order", { ascending: true })
          .order("created_at", { ascending: false }),
      ]);

    if (contentErr) {
      showToast(`Failed loading content: ${contentErr.message}`, "error");
    } else {
      fillContentForm(contentRow);
    }

    if (projErr) {
      showToast(`Failed loading projects: ${projErr.message}`, "error");
    } else {
      state.projects = Array.isArray(projectRows) ? projectRows : [];
      renderAdminProjects();
    }
  }

  function updateAuthUI(session) {
    state.session = session || null;
    const loginView = document.getElementById("admin-login-view");
    const dashboardView = document.getElementById("admin-dashboard-view");
    const userBar = document.getElementById("admin-user-bar");
    const userEmail = document.getElementById("admin-user-email");
    const mobileSidebarBtn = document.getElementById("mobile-sidebar-toggle");

    if (session && session.user) {
      if (
        typeof window.isAdminUser === "function" &&
        !window.isAdminUser(session.user)
      ) {
        if (state.supabase) state.supabase.auth.signOut();
        showToast("403 Forbidden: Akun ini bukan admin.", "error");
        return;
      }

      document.body.classList.add("is-authenticated");
      loginView.setAttribute("hidden", "");
      dashboardView.removeAttribute("hidden");
      userBar.removeAttribute("hidden");
      if (mobileSidebarBtn) mobileSidebarBtn.removeAttribute("hidden");
      userEmail.textContent = session.user.email || "Admin";
      loadDashboardData();
      if (state.jobTracker) state.jobTracker.load();
    } else {
      document.body.classList.remove("is-authenticated");
      dashboardView.setAttribute("hidden", "");
      userBar.setAttribute("hidden", "");
      if (mobileSidebarBtn) mobileSidebarBtn.setAttribute("hidden", "");
      loginView.removeAttribute("hidden");
    }
  }

  function openProjectModal(project) {
    const modal = document.getElementById("project-modal");
    const titleEl = document.getElementById("project-modal-title");
    const fileInput = document.getElementById("project-thumb-file");
    const previewWrap = document.getElementById("project-thumb-preview-wrap");
    const previewImg = document.getElementById("project-thumb-preview");

    fileInput.value = "";

    if (project) {
      titleEl.textContent = `Edit Project: ${project.title}`;
      document.getElementById("project-id").value = project.id || "";
      document.getElementById("project-title").value = project.title || "";
      document.getElementById("project-category").value = project.category || "Web App";
      document.getElementById("project-description").value = project.description || "";
      document.getElementById("project-tech").value = Array.isArray(project.tech)
        ? project.tech.join(", ")
        : "";
      document.getElementById("project-live-url").value = project.live_url || "";
      document.getElementById("project-github-url").value = project.github_url || "";
      document.getElementById("project-sort-order").value =
        project.sort_order != null ? String(project.sort_order) : "0";
      document.getElementById("project-mockup-type").value =
        project.mockup_type || "";
      document.getElementById("project-thumb-url").value =
        project.thumbnail_url || "";

      if (project.thumbnail_url) {
        const src =
          project.thumbnail_url.startsWith("http") ||
          project.thumbnail_url.startsWith("/")
            ? project.thumbnail_url
            : `/${project.thumbnail_url}`;
        previewImg.src = src;
        previewWrap.removeAttribute("hidden");
      } else {
        previewImg.src = "";
        previewWrap.setAttribute("hidden", "");
      }
    } else {
      titleEl.textContent = "Add New Project";
      document.getElementById("project-form").reset();
      document.getElementById("project-id").value = "";
      document.getElementById("project-sort-order").value = String(
        state.projects.length + 1
      );
      previewImg.src = "";
      previewWrap.setAttribute("hidden", "");
    }

    modal.removeAttribute("hidden");
    document.getElementById("project-title").focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (modal) modal.setAttribute("hidden", "");
  }

  function bindEvents() {
    const loginForm = document.getElementById("login-form");
    const loginErr = document.getElementById("login-error");
    const loginBtn = document.getElementById("login-submit-btn");
    const logoutBtn = document.getElementById("logout-btn");

    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        loginErr.setAttribute("hidden", "");

        if (!state.supabase) {
          loginErr.textContent =
            "Supabase is not configured yet. Please fill supabase-config.js first.";
          loginErr.removeAttribute("hidden");
          return;
        }

        const email = document.getElementById("login-email").value.trim();
        const password = document.getElementById("login-password").value;

        loginBtn.disabled = true;
        loginBtn.textContent = "Signing in...";

        try {
          const { data, error } = await state.supabase.auth.signInWithPassword({
            email,
            password,
          });
          if (error) throw error;
          updateAuthUI(data.session);
          showToast("Signed in successfully.", "success");
        } catch (err) {
          loginErr.textContent = err.message || "Invalid login credentials.";
          loginErr.removeAttribute("hidden");
        } finally {
          loginBtn.disabled = false;
          loginBtn.textContent = "Sign In to Dashboard";
        }
      });
    }

    const handleLogout = async () => {
      if (!state.supabase) return;
      if (typeof window.AdminSidebar?.closeMobile === "function") {
        window.AdminSidebar.closeMobile();
      }
      await state.supabase.auth.signOut();
      updateAuthUI(null);
      showToast("Signed out.", "success");
    };

    if (logoutBtn) {
      logoutBtn.addEventListener("click", handleLogout);
    }

    const sidebarLogoutBtn = document.getElementById("sidebar-logout-btn");
    if (sidebarLogoutBtn) {
      sidebarLogoutBtn.addEventListener("click", handleLogout);
    }

    // Save Content & Descriptions
    const contentForm = document.getElementById("content-form");
    const saveContentBtn = document.getElementById("save-content-btn");
    if (contentForm) {
      contentForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!state.supabase) return;

        const typingRaw = document
          .getElementById("field-typing-phrases")
          .value.split(",")
          .map((s) => s.trim())
          .filter(Boolean);

        const payload = {
          id: "main",
          hero_greeting: document.getElementById("field-hero-greeting").value.trim(),
          hero_tagline: document.getElementById("field-hero-tagline").value.trim(),
          typing_phrases: typingRaw.length ? typingRaw : ["Web Developer"],
          cv_url: document.getElementById("field-cv-url").value.trim(),
          about_heading: document.getElementById("field-about-heading").value.trim(),
          about_bio_1: document.getElementById("field-about-bio-1").value.trim(),
          about_bio_2: document.getElementById("field-about-bio-2").value.trim(),
          profile_name: document.getElementById("field-profile-name").value.trim(),
          profile_role: document.getElementById("field-profile-role").value.trim(),
          profile_location: document
            .getElementById("field-profile-location")
            .value.trim(),
          profile_availability: document
            .getElementById("field-profile-availability")
            .value.trim(),
          contact_title: document.getElementById("field-contact-title").value.trim(),
          contact_desc: document.getElementById("field-contact-desc").value.trim(),
          email: document.getElementById("field-email").value.trim(),
          phone_display: document.getElementById("field-phone").value.trim(),
          whatsapp_url: document.getElementById("field-whatsapp-url").value.trim(),
          updated_at: new Date().toISOString(),
        };

        saveContentBtn.disabled = true;
        saveContentBtn.textContent = "Saving...";

        try {
          const { error } = await state.supabase
            .from("site_content")
            .upsert(payload, { onConflict: "id" });
          if (error) throw error;
          state.siteContent = Object.assign({}, state.siteContent, payload);
          try {
            localStorage.setItem(
              SITE_CONTENT_CACHE_KEY,
              JSON.stringify(state.siteContent)
            );
          } catch (errCache) {
            // Ignore storage errors
          }
          showToast("All descriptions saved to Supabase.", "success");
        } catch (err) {
          showToast(`Error saving content: ${err.message}`, "error");
        } finally {
          saveContentBtn.disabled = false;
          saveContentBtn.textContent = "Save All Descriptions";
        }
      });
    }

    // About Photo preview + upload + reset
    const aboutFileInput = document.getElementById("about-photo-file");
    const aboutPhotoUrlInput = document.getElementById("about-photo-url-input");
    const aboutPreview = document.getElementById("about-photo-preview");
    const aboutPhotoForm = document.getElementById("about-photo-form");
    const saveAboutPhotoBtn = document.getElementById("save-about-photo-btn");
    const resetAboutPhotoBtn = document.getElementById("reset-about-photo-btn");

    if (aboutFileInput) {
      aboutFileInput.addEventListener("change", () => {
        const file = aboutFileInput.files && aboutFileInput.files[0];
        if (!file) return;
        const err = validateImageFile(file);
        if (err) {
          showToast(err, "error");
          aboutFileInput.value = "";
          return;
        }
        aboutPreview.src = URL.createObjectURL(file);
      });
    }

    if (aboutPhotoForm) {
      aboutPhotoForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!state.supabase) return;

        const file = aboutFileInput.files && aboutFileInput.files[0];
        let nextUrl = aboutPhotoUrlInput.value.trim();

        saveAboutPhotoBtn.disabled = true;
        saveAboutPhotoBtn.textContent = "Uploading & Saving...";

        try {
          if (file) {
            nextUrl = await uploadImageToStorage(file, "about");
            aboutPhotoUrlInput.value = nextUrl;
          }
          const { error } = await state.supabase
            .from("site_content")
            .upsert(
              {
                id: "main",
                about_photo_url: nextUrl || null,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "id" }
            );
          if (error) throw error;
          aboutPreview.src = nextUrl || "/assets/profile.webp";
          aboutFileInput.value = "";
          showToast("About photo updated!", "success");
        } catch (err) {
          showToast(`Failed to save About photo: ${err.message}`, "error");
        } finally {
          saveAboutPhotoBtn.disabled = false;
          saveAboutPhotoBtn.textContent = "Save About Photo";
        }
      });
    }

    if (resetAboutPhotoBtn) {
      resetAboutPhotoBtn.addEventListener("click", async () => {
        if (!state.supabase) return;
        resetAboutPhotoBtn.disabled = true;
        try {
          const { error } = await state.supabase
            .from("site_content")
            .upsert(
              {
                id: "main",
                about_photo_url: null,
                updated_at: new Date().toISOString(),
              },
              { onConflict: "id" }
            );
          if (error) throw error;
          aboutPhotoUrlInput.value = "";
          aboutFileInput.value = "";
          aboutPreview.src = "/assets/profile.webp";
          showToast("About photo reset to default portrait.", "success");
        } catch (err) {
          showToast(`Failed to reset photo: ${err.message}`, "error");
        } finally {
          resetAboutPhotoBtn.disabled = false;
        }
      });
    }

    // Projects CRUD
    const addProjectBtn = document.getElementById("add-project-btn");
    const projectsList = document.getElementById("admin-projects-list");
    const projectModal = document.getElementById("project-modal");
    const projectForm = document.getElementById("project-form");
    const closeModalBtn = document.getElementById("close-project-modal-btn");
    const cancelProjectBtn = document.getElementById("cancel-project-btn");
    const projectThumbFile = document.getElementById("project-thumb-file");
    const projectThumbUrl = document.getElementById("project-thumb-url");
    const projectThumbPreviewWrap = document.getElementById(
      "project-thumb-preview-wrap"
    );
    const projectThumbPreview = document.getElementById("project-thumb-preview");
    const saveProjectBtn = document.getElementById("save-project-btn");

    if (addProjectBtn) {
      addProjectBtn.addEventListener("click", () => openProjectModal(null));
    }
    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closeProjectModal);
    }
    if (cancelProjectBtn) {
      cancelProjectBtn.addEventListener("click", closeProjectModal);
    }
    if (projectModal) {
      projectModal.addEventListener("click", (e) => {
        if (e.target.hasAttribute("data-close-modal")) {
          closeProjectModal();
        }
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && projectModal && !projectModal.hidden) {
        closeProjectModal();
      }
    });

    if (projectThumbFile) {
      projectThumbFile.addEventListener("change", () => {
        const file = projectThumbFile.files && projectThumbFile.files[0];
        if (!file) return;
        const err = validateImageFile(file);
        if (err) {
          showToast(err, "error");
          projectThumbFile.value = "";
          return;
        }
        projectThumbPreview.src = URL.createObjectURL(file);
        projectThumbPreviewWrap.removeAttribute("hidden");
      });
    }

    if (projectThumbUrl) {
      projectThumbUrl.addEventListener("input", () => {
        const val = projectThumbUrl.value.trim();
        if (val) {
          projectThumbPreview.src =
            val.startsWith("http") || val.startsWith("/") ? val : `/${val}`;
          projectThumbPreviewWrap.removeAttribute("hidden");
        } else if (!(projectThumbFile.files && projectThumbFile.files[0])) {
          projectThumbPreviewWrap.setAttribute("hidden", "");
        }
      });
    }

    if (projectsList) {
      projectsList.addEventListener("click", async (e) => {
        const btn = e.target.closest("button[data-action]");
        if (!btn) return;
        const id = btn.getAttribute("data-id");
        const action = btn.getAttribute("data-action");
        const project = state.projects.find((p) => String(p.id) === String(id));
        if (!project) return;

        if (action === "edit") {
          openProjectModal(project);
          return;
        }

        if (action === "delete") {
          if (!window.confirm(`Delete project "${project.title}"?`)) return;
          btn.disabled = true;
          try {
            const { error } = await state.supabase
              .from("projects")
              .delete()
              .eq("id", project.id);
            if (error) throw error;
            state.projects = state.projects.filter((p) => p.id !== project.id);
            renderAdminProjects();
            showToast(`Deleted "${project.title}".`, "success");
          } catch (err) {
            showToast(`Delete failed: ${err.message}`, "error");
            btn.disabled = false;
          }
        }
      });
    }

    if (projectForm) {
      projectForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!state.supabase) return;

        const existingId = document.getElementById("project-id").value.trim();
        const file = projectThumbFile.files && projectThumbFile.files[0];
        let thumbUrl = projectThumbUrl.value.trim();

        saveProjectBtn.disabled = true;
        saveProjectBtn.textContent = "Saving...";

        try {
          if (file) {
            thumbUrl = await uploadImageToStorage(file, "projects");
          }

          const techArr = document
            .getElementById("project-tech")
            .value.split(",")
            .map((t) => t.trim())
            .filter(Boolean);

          const payload = {
            title: document.getElementById("project-title").value.trim(),
            category: document.getElementById("project-category").value.trim(),
            description: document
              .getElementById("project-description")
              .value.trim(),
            tech: techArr,
            live_url:
              document.getElementById("project-live-url").value.trim() || null,
            github_url:
              document.getElementById("project-github-url").value.trim() || null,
            sort_order:
              parseInt(
                document.getElementById("project-sort-order").value,
                10
              ) || 0,
            mockup_type:
              document.getElementById("project-mockup-type").value || null,
            thumbnail_url: thumbUrl || null,
            updated_at: new Date().toISOString(),
          };

          if (existingId) {
            const { error } = await state.supabase
              .from("projects")
              .update(payload)
              .eq("id", existingId);
            if (error) throw error;
            showToast(`Updated "${payload.title}".`, "success");
          } else {
            const { error } = await state.supabase
              .from("projects")
              .insert(payload);
            if (error) throw error;
            showToast(`Added "${payload.title}".`, "success");
          }

          closeProjectModal();
          await loadDashboardData();
        } catch (err) {
          showToast(`Failed saving project: ${err.message}`, "error");
        } finally {
          saveProjectBtn.disabled = false;
          saveProjectBtn.textContent = "Save Project";
        }
      });
    }
  }

  async function initAdmin() {
    initThemeToggle();
    initNavigation();
    bindEvents();

    const setupBanner = document.getElementById("setup-banner");
    state.supabase = window.createPortfolioSupabaseClient
      ? window.createPortfolioSupabaseClient()
      : null;

    if (!state.supabase) {
      if (setupBanner) setupBanner.removeAttribute("hidden");
      return;
    }

    const { data, error } = await state.supabase.auth.getSession();
    if (error) {
      showToast(`Auth check error: ${error.message}`, "error");
    }
    updateAuthUI(data ? data.session : null);

    state.supabase.auth.onAuthStateChange((_event, session) => {
      updateAuthUI(session);
    });
  }

  document.addEventListener("DOMContentLoaded", initAdmin);
})();
