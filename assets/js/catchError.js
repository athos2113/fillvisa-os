/**
 * catchError.js — Fillvisa Plus
 * Drop-in error/success feedback for any form download page.
 * Depends on Bootstrap 5 (already loaded in appheader.php).
 * Usage: <script src="catchError.js"></script>
 */

(function () {

  const locale = /(?:^|\/)es(?:\/|$)/i.test(location.pathname)
    || /^es(?:-|$)/i.test(document.documentElement.lang || '') ? 'es' : 'en';
  const spanish = {
    "Dismiss": "Cerrar",
    "Generating…": "Generando…",
    "Generate PDF": "Generar PDF",
    "Try Again": "Volver a intentar",
    "Details:": "Detalles:",
    "An unknown error occurred.": "Se produjo un error desconocido.",
    "PDF generation failed": "No se pudo generar el PDF",
    "Something went wrong while building your PDF.": "Se produjo un problema al generar tu PDF.",
    "PDF ready!": "¡PDF listo!",
    "Your filled form is downloading now. Check your downloads folder.": "Tu formulario completado se está descargando. Revisa tu carpeta de descargas.",
    "If this project helped you": "Si este proyecto te ayudó",
    "Your PDF is ready. Fillvisa is a one-person project, and a coffee helps me keep making these forms a little less painful.": "Tu PDF está listo. Fillvisa es un proyecto de una sola persona, y un café me ayuda a seguir haciendo que estos formularios sean un poco más fáciles.",
    "Want help reviewing before you file?": "¿Quieres ayuda para revisar antes de presentar?",
    "Your Fillvisa PDF is ready. If you want guided filing support, SimpleCitizen packages include attorney review through their platform.": "Tu PDF de Fillvisa está listo. Si quieres asistencia guiada para la presentación, los paquetes de SimpleCitizen incluyen revisión por un abogado a través de su plataforma.",
    "Please use the <strong>chat widget</strong> to report this — copy the error detail above and paste it to our support team.": "Usa el <strong>chat</strong> para informar de este problema: copia los detalles del error que aparecen arriba y envíalos a nuestro equipo de asistencia."
};
  const t = text => locale === 'es' ? (spanish[text] || text) : text;


  // ── Inject toast container once ──────────────────────────────────────────
  function getOrCreateContainer() {
    let container = document.getElementById("fv-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "fv-toast-container";
      container.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9999;
        display: flex;
        flex-direction: column;
        gap: 10px;
        max-width: 360px;
      `;
      document.body.appendChild(container);
    }
    return container;
  }


  // ── Core toast renderer ───────────────────────────────────────────────────
  function showToast({ type, title, message, autoDismiss = false, dismissAfter = 4000 }) {
    const container = getOrCreateContainer();

    const colors = {
      error:   { bg: "#fff0f0", border: "#f5c2c7", icon: "❌", titleColor: "#842029" },
      success: { bg: "#f0fff4", border: "#b7dfc3", icon: "✅", titleColor: "#0f5132" },
    };

    const { bg, border, icon, titleColor } = colors[type] || colors.error;

    const toast = document.createElement("div");
    toast.style.cssText = `
      background: ${bg};
      border: 1px solid ${border};
      border-radius: 8px;
      box-shadow: 0 4px 16px rgba(0,0,0,0.10);
      padding: 14px 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      animation: fv-slide-in 0.22s ease;
      font-family: inherit;
    `;

    toast.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span style="font-weight:600; color:${titleColor}; font-size:0.9rem;">
          ${icon}&nbsp; ${title}
        </span>
        <button onclick="this.closest('.fv-toast').remove()" style="
          background:none; border:none; cursor:pointer;
          font-size:1rem; color:#888; line-height:1; padding:0;
        " aria-label="${t("Dismiss")}">✕</button>
      </div>
      <div style="font-size:0.82rem; color:#333; line-height:1.45; word-break:break-word;">
        ${message}
      </div>
    `;
    toast.classList.add("fv-toast");

    // Inject keyframe once
    if (!document.getElementById("fv-toast-style")) {
      const style = document.createElement("style");
      style.id = "fv-toast-style";
      style.textContent = `
        @keyframes fv-slide-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `;
      document.head.appendChild(style);
    }

    container.appendChild(toast);

    if (autoDismiss) {
      setTimeout(() => toast.remove(), dismissAfter);
    }

    return toast;
  }


  // ── Button state helpers ──────────────────────────────────────────────────
  function setButtonLoading() {
    const btn = document.getElementById("generatePdfBtn");
    if (!btn) return;
    btn.disabled = true;
    btn._originalText = btn.innerHTML;
    btn.innerHTML = `
      <span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
      ${t("Generating…")}
    `;
  }

  function setButtonReady(forceLabel = null) {
    const btn = document.getElementById("generatePdfBtn");
    if (!btn) return;
    btn.disabled = false;
    btn.innerHTML = forceLabel || btn._originalText || t("Generate PDF");
  }


  // ── Public API ────────────────────────────────────────────────────────────

  /**
   * Call inside fillForm()'s catch block.
   * @param {Error} err - The caught error object.
   */
  window.catchError = function (err) {
    console.error("❌ fillForm error:", err);

    setButtonReady(t("Try Again"));

    // Friendly message + raw detail for support
    const userMessage = err?.message
      ? `<strong>${t("Details:")}</strong> <code style="font-size:0.78rem;">${escapeHtml(err.message)}</code>`
      : t("An unknown error occurred.");

    showToast({
      type: "error",
      title: t("PDF generation failed"),
      message: `
        ${t("Something went wrong while building your PDF.")}<br><br>
        ${userMessage}<br><br>
        ${t("Please use the <strong>chat widget</strong> to report this — copy the error detail above and paste it to our support team.")}
      `,
      autoDismiss: false,
    });
  };


  /**
   * Call at the end of fillForm()'s try block, after download() fires.
   */
  window.catchSuccess = function () {
    setButtonReady();

    showToast({
      type: "success",
      title: t("PDF ready!"),
      message: t("Your filled form is downloading now. Check your downloads folder."),
      autoDismiss: true,
      dismissAfter: 4000,
    });

    window.FillvisaDonate?.show("pdf-download-success", {
      title: t("If this project helped you"),
      body: t("Your PDF is ready. Fillvisa is a one-person project, and a coffee helps me keep making these forms a little less painful.")
    });

  };


  /**
   * Call at the top of fillForm(), before any async work begins.
   */
  window.catchStart = function () {
    setButtonLoading();
  };


  // ── Util ──────────────────────────────────────────────────────────────────
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

})();
