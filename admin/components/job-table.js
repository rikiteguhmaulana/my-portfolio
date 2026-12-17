/**
 * JobTable — Summary KPI cards, deadline alerts, desktop table & mobile card list.
 */
window.JobTable = (function () {
  "use strict";

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatRupiah(value) {
    const num = Number(value) || 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  }

  function formatDate(dateStr) {
    if (!dateStr) return "-";
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  function getDeadlineState(dateStr, isDone) {
    if (!dateStr || isDone) return null;
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;

    const diffDays = Math.ceil((target - today) / 86400000);
    if (diffDays < 0) {
      return { level: "overdue", label: `Terlambat ${Math.abs(diffDays)}h` };
    }
    if (diffDays <= 3) {
      return {
        level: "soon",
        label: diffDays === 0 ? "Hari ini" : `${diffDays}h lagi`,
      };
    }
    return null;
  }

  function getPaymentBadgeClass(status) {
    if (status === "Lunas") return "jt-badge jt-badge--green";
    if (status === "DP") return "jt-badge jt-badge--yellow";
    return "jt-badge jt-badge--red";
  }

  function getProjectBadgeClass(status) {
    if (status === "Selesai") return "jt-badge jt-badge--green";
    if (status === "Dikerjakan" || status === "Revisi") {
      return "jt-badge jt-badge--yellow";
    }
    if (status === "Dibatalkan") return "jt-badge jt-badge--red";
    return "jt-badge jt-badge--neutral";
  }

  const EDIT_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z"></path></svg>';
  const DELETE_ICON =
    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>';

  function renderDeadlineCell(dateStr, alertState) {
    const formatted = escapeHtml(formatDate(dateStr));
    if (!alertState) return `<span class="jt-date-text">${formatted}</span>`;
    const cls =
      alertState.level === "overdue"
        ? "jt-deadline-flag jt-deadline-flag--overdue"
        : "jt-deadline-flag jt-deadline-flag--soon";
    return `
      <div class="jt-date-stack">
        <span class="jt-date-text">${formatted}</span>
        <span class="${cls}">${escapeHtml(alertState.label)}</span>
      </div>
    `;
  }

  function renderStats(allJobs) {
    const totalEl = document.getElementById("jt-stat-total");
    const revenueEl = document.getElementById("jt-stat-revenue");
    const unpaidEl = document.getElementById("jt-stat-unpaid");
    const activeEl = document.getElementById("jt-stat-active");

    const list = Array.isArray(allJobs) ? allJobs : [];
    let totalRevenue = 0;
    let totalUnpaid = 0;
    let activeCount = 0;

    list.forEach((job) => {
      const price = Math.max(0, Number(job.price) || 0);
      const dp = Math.max(0, Number(job.down_payment) || 0);

      if (job.project_status !== "Dibatalkan") {
        if (job.payment_status === "Lunas") {
          totalRevenue += price;
        } else {
          totalRevenue += Math.min(dp, price);
          totalUnpaid += Math.max(0, price - dp);
        }
      }

      if (
        job.project_status === "Pending" ||
        job.project_status === "Dikerjakan" ||
        job.project_status === "Revisi"
      ) {
        activeCount += 1;
      }
    });

    if (totalEl) totalEl.textContent = String(list.length);
    if (revenueEl) revenueEl.textContent = formatRupiah(totalRevenue);
    if (unpaidEl) unpaidEl.textContent = formatRupiah(totalUnpaid);
    if (activeEl) activeEl.textContent = String(activeCount);
  }

  function render(jobs, stateFlags) {
    const container = document.getElementById("job-tracker-content");
    if (!container) return;

    const flags = stateFlags || {};
    if (flags.loading) {
      container.innerHTML = `
        <div class="admin-card jt-state-box">
          <div class="jt-spinner" aria-hidden="true"></div>
          <p class="admin-muted">Memuat data Job Tracker...</p>
        </div>
      `;
      return;
    }

    if (!Array.isArray(jobs) || jobs.length === 0) {
      const emptyMsg = flags.hasActiveFilter
        ? "Tidak ada project yang cocok dengan pencarian/filter."
        : "Belum ada project joki";
      container.innerHTML = `
        <div class="admin-card jt-state-box">
          <p class="jt-empty-title">${escapeHtml(emptyMsg)}</p>
          <p class="admin-muted admin-small">
            ${
              flags.hasActiveFilter
                ? "Coba ubah kata kunci pencarian atau reset filter status."
                : 'Klik tombol "+ Tambah Project" untuk mencatat project freelance/joki baru.'
            }
          </p>
        </div>
      `;
      return;
    }

    const desktopRows = jobs
      .map((job) => {
        const price = Number(job.price) || 0;
        const dp = Number(job.down_payment) || 0;
        const remaining =
          job.payment_status === "Lunas" ? 0 : Math.max(0, price - dp);
        const projDone =
          job.project_status === "Selesai" ||
          job.project_status === "Dibatalkan";
        const payDone =
          job.payment_status === "Lunas" ||
          job.project_status === "Dibatalkan";

        const projAlert = getDeadlineState(job.deadline_project, projDone);
        const payAlert = getDeadlineState(job.payment_deadline, payDone);
        const hasAlert = Boolean(projAlert || payAlert);

        return `
          <tr class="${hasAlert ? "jt-row--urgent" : ""}">
            <td>
              <button type="button" class="jt-proj-link" data-job-action="edit" data-job-id="${escapeHtml(job.id)}" title="Klik untuk edit project">
                ${escapeHtml(job.project_name)}
              </button>
              ${
                job.description
                  ? `<div class="jt-proj-note">${escapeHtml(job.description)}</div>`
                  : ""
              }
            </td>
            <td>
              <div class="jt-client-name">${escapeHtml(job.client_name)}</div>
              ${
                job.client_contact
                  ? `<div class="jt-client-contact">${escapeHtml(job.client_contact)}</div>`
                  : ""
              }
            </td>
            <td><span class="jt-date-text">${escapeHtml(formatDate(job.start_date))}</span></td>
            <td>${renderDeadlineCell(job.deadline_project, projAlert)}</td>
            <td>${renderDeadlineCell(job.payment_deadline, payAlert)}</td>
            <td>
              <div class="jt-price">${escapeHtml(formatRupiah(price))}</div>
              <div class="jt-subprice">
                DP: ${escapeHtml(formatRupiah(dp))} &middot; Sisa: ${escapeHtml(formatRupiah(remaining))}
              </div>
            </td>
            <td>
              <span class="${getPaymentBadgeClass(job.payment_status)}">${escapeHtml(job.payment_status)}</span>
            </td>
            <td>
              <span class="${getProjectBadgeClass(job.project_status)}">${escapeHtml(job.project_status)}</span>
            </td>
            <td>
              <div class="jt-row-actions">
                <button type="button" class="jt-icon-btn" data-job-action="edit" data-job-id="${escapeHtml(job.id)}" aria-label="Edit ${escapeHtml(job.project_name)}" title="Edit">
                  ${EDIT_ICON}
                </button>
                <button type="button" class="jt-icon-btn jt-icon-btn--danger" data-job-action="delete" data-job-id="${escapeHtml(job.id)}" aria-label="Hapus ${escapeHtml(job.project_name)}" title="Hapus">
                  ${DELETE_ICON}
                </button>
              </div>
            </td>
          </tr>
        `;
      })
      .join("");

    const mobileCards = jobs
      .map((job) => {
        const price = Number(job.price) || 0;
        const dp = Number(job.down_payment) || 0;
        const remaining =
          job.payment_status === "Lunas" ? 0 : Math.max(0, price - dp);
        const projDone =
          job.project_status === "Selesai" ||
          job.project_status === "Dibatalkan";
        const payDone =
          job.payment_status === "Lunas" ||
          job.project_status === "Dibatalkan";

        const projAlert = getDeadlineState(job.deadline_project, projDone);
        const payAlert = getDeadlineState(job.payment_deadline, payDone);
        const hasAlert = Boolean(projAlert || payAlert);

        return `
          <article class="admin-card jt-mobile-card ${hasAlert ? "jt-mobile-card--urgent" : ""}">
            <div class="jt-mobile-head">
              <div>
                <h3 class="jt-proj-name">
                  <button type="button" class="jt-proj-link" data-job-action="edit" data-job-id="${escapeHtml(job.id)}" title="Klik untuk edit project">
                    ${escapeHtml(job.project_name)}
                  </button>
                </h3>
                <p class="jt-client-name">${escapeHtml(job.client_name)}${job.client_contact ? ` &middot; ${escapeHtml(job.client_contact)}` : ""}</p>
              </div>
              <div class="jt-mobile-badges">
                <span class="${getPaymentBadgeClass(job.payment_status)}">${escapeHtml(job.payment_status)}</span>
                <span class="${getProjectBadgeClass(job.project_status)}">${escapeHtml(job.project_status)}</span>
              </div>
            </div>
            ${job.description ? `<p class="admin-muted admin-small">${escapeHtml(job.description)}</p>` : ""}
            <div class="jt-mobile-meta">
              <div><span class="jt-meta-lbl">Mulai</span><span class="jt-date-text">${escapeHtml(formatDate(job.start_date))}</span></div>
              <div><span class="jt-meta-lbl">Deadline</span>${renderDeadlineCell(job.deadline_project, projAlert)}</div>
              <div><span class="jt-meta-lbl">Batas Bayar</span>${renderDeadlineCell(job.payment_deadline, payAlert)}</div>
              <div><span class="jt-meta-lbl">Total / Sisa</span><span>${escapeHtml(formatRupiah(price))} (${escapeHtml(formatRupiah(remaining))})</span></div>
            </div>
            <div class="jt-mobile-actions">
              <button type="button" class="jt-icon-btn" data-job-action="edit" data-job-id="${escapeHtml(job.id)}" aria-label="Edit ${escapeHtml(job.project_name)}" title="Edit">
                ${EDIT_ICON}
              </button>
              <button type="button" class="jt-icon-btn jt-icon-btn--danger" data-job-action="delete" data-job-id="${escapeHtml(job.id)}" aria-label="Hapus ${escapeHtml(job.project_name)}" title="Hapus">
                ${DELETE_ICON}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="admin-card jt-table-wrap">
        <table class="jt-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Klien</th>
              <th>Mulai</th>
              <th>Deadline</th>
              <th>Deadline Bayar</th>
              <th>Harga</th>
              <th>Pembayaran</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>${desktopRows}</tbody>
        </table>
      </div>
      <div class="jt-mobile-list">${mobileCards}</div>
    `;
  }

  return { renderStats, render };
})();
