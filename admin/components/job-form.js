/**
 * JobForm — Add / Edit modal form for Job Tracker with validation & live balance calc.
 */
window.JobForm = (function () {
  "use strict";

  function formatRupiah(value) {
    const num = Number(value) || 0;
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  }

  function parseCurrencyDigits(raw) {
    const digits = String(raw == null ? "" : raw).replace(/\D/g, "");
    return digits ? parseInt(digits, 10) : 0;
  }

  function formatThousands(value) {
    const num = Math.max(0, Math.round(Number(value) || 0));
    return new Intl.NumberFormat("id-ID").format(num);
  }

  function init(options) {
    const opts = options || {};
    const modal = document.getElementById("job-modal");
    const form = document.getElementById("job-form");
    const modalTitle = document.getElementById("job-modal-title");
    const closeBtn = document.getElementById("close-job-modal-btn");
    const cancelBtn = document.getElementById("cancel-job-btn");
    const saveBtn = document.getElementById("save-job-btn");
    const errorBox = document.getElementById("job-form-error");

    const idInput = document.getElementById("job-id");
    const nameInput = document.getElementById("job-project-name");
    const clientInput = document.getElementById("job-client-name");
    const contactInput = document.getElementById("job-client-contact");
    const descInput = document.getElementById("job-description");
    const startInput = document.getElementById("job-start-date");
    const deadlineInput = document.getElementById("job-deadline-project");
    const payDeadlineInput = document.getElementById("job-payment-deadline");
    const priceInput = document.getElementById("job-price");
    const dpInput = document.getElementById("job-down-payment");
    const remainingDisplay = document.getElementById("job-remaining-display");
    const payStatusSelect = document.getElementById("job-payment-status");
    const projStatusSelect = document.getElementById("job-project-status");

    if (!modal || !form) return null;

    function showError(msg) {
      if (!errorBox) return;
      if (msg) {
        errorBox.textContent = msg;
        errorBox.removeAttribute("hidden");
      } else {
        errorBox.textContent = "";
        errorBox.setAttribute("hidden", "");
      }
    }

    function updateRemaining() {
      const total = parseCurrencyDigits(priceInput.value);
      const dp = parseCurrencyDigits(dpInput.value);
      const remaining = Math.max(0, total - dp);
      if (remainingDisplay) {
        remainingDisplay.textContent = formatRupiah(remaining);
      }
    }

    function bindCurrencyMask(input) {
      if (!input) return;
      input.addEventListener("input", () => {
        const numeric = parseCurrencyDigits(input.value);
        input.value = formatThousands(numeric);
        updateRemaining();
      });
    }

    function open(job) {
      showError("");
      if (job) {
        modalTitle.textContent = `Edit Job: ${job.project_name}`;
        idInput.value = job.id || "";
        nameInput.value = job.project_name || "";
        clientInput.value = job.client_name || "";
        contactInput.value = job.client_contact || "";
        descInput.value = job.description || "";
        startInput.value = job.start_date || "";
        deadlineInput.value = job.deadline_project || "";
        payDeadlineInput.value = job.payment_deadline || "";
        priceInput.value = formatThousands(job.price != null ? job.price : 0);
        dpInput.value = formatThousands(
          job.down_payment != null ? job.down_payment : 0
        );
        payStatusSelect.value = job.payment_status || "Belum Bayar";
        projStatusSelect.value = job.project_status || "Pending";
      } else {
        modalTitle.textContent = "Tambah Project Joki";
        form.reset();
        idInput.value = "";
        priceInput.value = "0";
        dpInput.value = "0";
        payStatusSelect.value = "Belum Bayar";
        projStatusSelect.value = "Pending";
      }
      updateRemaining();
      modal.removeAttribute("hidden");
      nameInput.focus();
    }

    function close() {
      showError("");
      modal.setAttribute("hidden", "");
    }

    function validate() {
      const projectName = nameInput.value.trim();
      const clientName = clientInput.value.trim();
      const startDate = startInput.value;
      const deadlineProject = deadlineInput.value;
      const paymentDeadline = payDeadlineInput.value;
      const price = parseCurrencyDigits(priceInput.value);
      const dp = parseCurrencyDigits(dpInput.value);

      if (!projectName) return "Nama project wajib diisi.";
      if (!clientName) return "Nama klien wajib diisi.";
      if (Number.isNaN(price) || price < 0) {
        return "Harga / total fee tidak boleh negatif.";
      }
      if (Number.isNaN(dp) || dp < 0) {
        return "Down Payment (DP) tidak boleh negatif.";
      }
      if (dp > price) {
        return "Down Payment (DP) tidak boleh melebihi total harga.";
      }
      if (startDate && deadlineProject && deadlineProject < startDate) {
        return "Deadline project tidak boleh sebelum tanggal mulai.";
      }
      if (startDate && paymentDeadline && paymentDeadline < startDate) {
        return "Deadline pembayaran tidak boleh sebelum tanggal mulai.";
      }
      return null;
    }

    bindCurrencyMask(priceInput);
    bindCurrencyMask(dpInput);

    if (closeBtn) closeBtn.addEventListener("click", close);
    if (cancelBtn) cancelBtn.addEventListener("click", close);

    modal.addEventListener("click", (event) => {
      if (event.target.hasAttribute("data-close-job-modal")) {
        close();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        close();
      }
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const err = validate();
      if (err) {
        showError(err);
        return;
      }

      showError("");
      const existingId = idInput.value.trim();
      const payload = {
        project_name: nameInput.value.trim(),
        client_name: clientInput.value.trim(),
        client_contact: contactInput.value.trim() || null,
        description: descInput.value.trim() || null,
        start_date: startInput.value || null,
        deadline_project: deadlineInput.value || null,
        payment_deadline: payDeadlineInput.value || null,
        price: parseCurrencyDigits(priceInput.value),
        down_payment: parseCurrencyDigits(dpInput.value),
        payment_status: payStatusSelect.value,
        project_status: projStatusSelect.value,
        updated_at: new Date().toISOString(),
      };

      saveBtn.disabled = true;
      saveBtn.textContent = "Menyimpan...";
      try {
        if (typeof opts.onSubmit === "function") {
          await opts.onSubmit(payload, existingId);
        }
        close();
      } catch (submitErr) {
        showError(submitErr.message || "Gagal menyimpan data job.");
      } finally {
        saveBtn.disabled = false;
        saveBtn.textContent = "Simpan Project";
      }
    });

    return { open, close };
  }

  return { init, formatRupiah };
})();
