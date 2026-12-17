/**
 * JobTracker — Admin-only CRUD controller for `public.job_tracker`.
 * Never exposed or loaded on the public portfolio page.
 */
window.JobTracker = (function () {
  "use strict";

  function init(options) {
    const opts = options || {};
    const notify = typeof opts.showToast === "function" ? opts.showToast : () => {};
    const getClient = opts.getSupabaseClient;

    const addBtn = document.getElementById("add-job-btn");
    const searchInput = document.getElementById("jt-search");
    const filterProjectSelect = document.getElementById("jt-filter-project");
    const filterPaymentSelect = document.getElementById("jt-filter-payment");
    const sortSelect = document.getElementById("jt-sort");
    const contentContainer = document.getElementById("job-tracker-content");

    let jobs = [];
    let isLoading = false;
    let formCtrl = null;

    async function requireAdminSession() {
      const client = typeof getClient === "function" ? getClient() : null;
      if (!client) {
        const err = new Error("Supabase belum dikonfigurasi.");
        err.status = 500;
        throw err;
      }

      const { data, error } = await client.auth.getSession();
      const session = data && data.session;
      if (error || !session || !session.user) {
        const err = new Error("401 Unauthorized: Silakan login sebagai admin.");
        err.status = 401;
        throw err;
      }

      if (
        typeof window.isAdminUser === "function" &&
        !window.isAdminUser(session.user)
      ) {
        const err = new Error("403 Forbidden: Akun ini tidak memiliki akses admin.");
        err.status = 403;
        throw err;
      }

      return client;
    }

    function getFilteredAndSorted() {
      const q = (searchInput ? searchInput.value : "").trim().toLowerCase();
      const projFilter = filterProjectSelect ? filterProjectSelect.value : "ALL";
      const payFilter = filterPaymentSelect ? filterPaymentSelect.value : "ALL";
      const sortBy = sortSelect ? sortSelect.value : "deadline_asc";

      const filtered = jobs.filter((job) => {
        if (projFilter !== "ALL" && job.project_status !== projFilter) {
          return false;
        }
        if (payFilter !== "ALL" && job.payment_status !== payFilter) {
          return false;
        }
        if (q) {
          const matchName = (job.project_name || "").toLowerCase().includes(q);
          const matchClient = (job.client_name || "").toLowerCase().includes(q);
          if (!matchName && !matchClient) return false;
        }
        return true;
      });

      const sorted = filtered.slice();
      sorted.sort((a, b) => {
        if (sortBy === "deadline_asc") {
          const da = a.deadline_project || "9999-12-31";
          const db = b.deadline_project || "9999-12-31";
          return da.localeCompare(db);
        }
        if (sortBy === "deadline_desc") {
          const da = a.deadline_project || "0000-01-01";
          const db = b.deadline_project || "0000-01-01";
          return db.localeCompare(da);
        }
        if (sortBy === "price_desc") {
          return (Number(b.price) || 0) - (Number(a.price) || 0);
        }
        return String(b.created_at || "").localeCompare(
          String(a.created_at || "")
        );
      });

      return {
        list: sorted,
        hasActiveFilter:
          Boolean(q) || projFilter !== "ALL" || payFilter !== "ALL",
      };
    }

    function refreshView() {
      if (!window.JobTable) return;
      window.JobTable.renderStats(jobs);
      const { list, hasActiveFilter } = getFilteredAndSorted();
      window.JobTable.render(list, { loading: isLoading, hasActiveFilter });
    }

    async function load() {
      isLoading = true;
      refreshView();
      try {
        const client = await requireAdminSession();
        const { data, error } = await client
          .from("job_tracker")
          .select("*")
          .order("deadline_project", { ascending: true, nullsFirst: false })
          .order("created_at", { ascending: false });

        if (error) throw error;
        jobs = Array.isArray(data) ? data : [];
      } catch (err) {
        notify(`Gagal memuat Job Tracker: ${err.message}`, "error");
      } finally {
        isLoading = false;
        refreshView();
      }
    }

    async function saveJob(payload, existingId) {
      const client = await requireAdminSession();
      if (existingId) {
        const { error } = await client
          .from("job_tracker")
          .update(payload)
          .eq("id", existingId);
        if (error) throw error;
        notify(`Project "${payload.project_name}" berhasil diperbarui.`, "success");
      } else {
        const { error } = await client.from("job_tracker").insert(payload);
        if (error) throw error;
        notify(`Project "${payload.project_name}" berhasil ditambahkan.`, "success");
      }
      await load();
    }

    async function deleteJob(job) {
      if (!window.confirm(`Hapus catatan project "${job.project_name}"?`)) {
        return;
      }
      try {
        const client = await requireAdminSession();
        const { error } = await client
          .from("job_tracker")
          .delete()
          .eq("id", job.id);
        if (error) throw error;
        jobs = jobs.filter((item) => item.id !== job.id);
        refreshView();
        notify(`Project "${job.project_name}" dihapus.`, "success");
      } catch (err) {
        notify(`Gagal menghapus project: ${err.message}`, "error");
      }
    }

    if (window.JobForm) {
      formCtrl = window.JobForm.init({ onSubmit: saveJob });
    }

    if (addBtn) {
      addBtn.addEventListener("click", () => {
        if (formCtrl) formCtrl.open(null);
      });
    }

    [searchInput, filterProjectSelect, filterPaymentSelect, sortSelect].forEach(
      (ctrl) => {
        if (!ctrl) return;
        const evt = ctrl.tagName === "INPUT" ? "input" : "change";
        ctrl.addEventListener(evt, refreshView);
      }
    );

    if (contentContainer) {
      contentContainer.addEventListener("click", (event) => {
        const btn = event.target.closest("button[data-job-action]");
        if (!btn) return;
        const id = btn.getAttribute("data-job-id");
        const action = btn.getAttribute("data-job-action");
        const job = jobs.find((item) => String(item.id) === String(id));
        if (!job) return;

        if (action === "edit" && formCtrl) {
          formCtrl.open(job);
        } else if (action === "delete") {
          deleteJob(job);
        }
      });
    }

    return { load, refreshView };
  }

  return { init };
})();
