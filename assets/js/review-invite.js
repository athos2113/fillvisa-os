/* Shared PDF email gate and optional bookmarklet review invitation. */
(() => {
  'use strict';
  // Page language takes precedence over the visitor's browser language.
  const locale = /(?:^|\/)es(?:\/|$)/i.test(location.pathname)
    || /^es(?:-|$)/i.test(document.documentElement.lang || '') ? 'es' : 'en';
  const spanish = {
    "Enter your email to continue": "Ingresa tu correo electrónico para continuar",
    "An email address is required to generate your PDF. We’ll use it to send a review invitation from Fillvisa. Leaving a review is optional.": "Se requiere una dirección de correo electrónico para generar tu PDF. La usaremos para enviarte una invitación de Fillvisa a dejar una reseña. Dejar una reseña es opcional.",
    "Email address": "Correo electrónico",
    "Your immigration form answers and PDF stay in your browser and are not sent with this request. No newsletters. We store your email address, form name, and submission time to request feedback. By continuing, you agree to receive a review invitation from Fillvisa.": "Tus respuestas del formulario de inmigración y el PDF permanecen en tu navegador y no se envían con esta solicitud. No enviamos boletines. Guardamos tu correo electrónico, el nombre del formulario y la fecha y hora de la solicitud para pedir tu opinión. Al continuar, aceptas recibir una invitación de Fillvisa a dejar una reseña.",
    "Privacy policy (opens in a new tab)": "Política de privacidad (se abre en una pestaña nueva)",
    "Continue to PDF preview": "Continuar a la vista previa del PDF",
    "Retry verification": "Reintentar la verificación",
    "Back to form": "Volver al formulario",
    "Verification could not load. Check your connection and retry.": "No se pudo cargar la verificación. Comprueba tu conexión y vuelve a intentarlo.",
    "Loading verification…": "Cargando la verificación…",
    "Verification expired. Please retry.": "La verificación caducó. Vuelve a intentarlo.",
    "Verification is unavailable. Please retry.": "La verificación no está disponible. Vuelve a intentarlo.",
    "Complete the verification to continue.": "Completa la verificación para continuar.",
    "Saving your request…": "Guardando tu solicitud…",
    "The invitation could not be confirmed. Please retry.": "No se pudo confirmar la invitación. Vuelve a intentarlo.",
    "We could not save your request. Your PDF has not been generated. Please retry verification and submit again.": "No pudimos guardar tu solicitud. Tu PDF no se ha generado. Repite la verificación y vuelve a enviar la solicitud.",
    "Submit PDF": "Enviar PDF",
    "Saved answers changed. Please review and submit your form again.": "Las respuestas guardadas han cambiado. Revisa y vuelve a enviar tu formulario.",
    "Your bookmarklet is ready to use.": "Tu marcador con código está listo para usar.",
    "Your PDF download is unaffected.": "La descarga de tu PDF no se ve afectada.",
    "Could you leave a review of Fillvisa?": "¿Podrías dejar una reseña de Fillvisa?",
    "Your honest feedback helps others know what to expect. Your review will appear on": "Tu opinión sincera ayuda a otras personas a saber qué esperar. Tu reseña aparecerá en",
    "Trustpilot, where you can also read previous reviews": "Trustpilot, donde también puedes leer reseñas anteriores",
    " (opens in a new tab)": " (se abre en una pestaña nueva)",
    "Enter your email for a review invitation from Fillvisa. If you have already requested one, we will not send another.": "Ingresa tu correo electrónico para recibir una invitación de Fillvisa a dejar una reseña. Si ya has solicitado una, no enviaremos otra.",
    "you@example.com": "tu@ejemplo.com",
    "No newsletters.": "No enviamos boletines.",
    "Your saved form answers are not sent with this request.": "Tus respuestas guardadas no se envían con esta solicitud.",
    "Your immigration form answers and PDF stay in your browser.": "Tus respuestas del formulario de inmigración y el PDF permanecen en tu navegador.",
    "We store your email address, form name, and submission time. By requesting an invitation, you agree to receive a review invitation from Fillvisa.": "Guardamos tu correo electrónico, el nombre del formulario y la fecha y hora de la solicitud. Al solicitar una invitación, aceptas recibir una invitación de Fillvisa a dejar una reseña.",
    "Email me a review invitation": "Enviarme una invitación a dejar una reseña",
    "No thanks": "No, gracias",
    "Verification is unavailable.": "La verificación no está disponible.",
    "Feedback invitations are unavailable.": "Las invitaciones a dejar una reseña no están disponibles.",
    "Request unavailable.": "La solicitud no está disponible.",
    "Thank you for helping Fillvisa grow!": "¡Gracias por ayudar a Fillvisa a crecer!",
    "Your request is saved. Fillvisa sends one review invitation per email address; repeat requests will not send another.": "Tu solicitud se ha guardado. Fillvisa envía una invitación a dejar una reseña por dirección de correo electrónico; las solicitudes repetidas no generan otra invitación.",
    "Your honest review helps the next person find Fillvisa and know what to expect.": "Tu reseña sincera ayuda a otras personas a encontrar Fillvisa y saber qué esperar.",
    "We could not confirm your request.": "No pudimos confirmar tu solicitud.",
    "Please enter your email address.": "Ingresa tu correo electrónico.",
    "Please enter a valid email address.": "Ingresa una dirección de correo electrónico válida."
};
  const t = text => locale === 'es' ? (spanish[text] || text) : text;
  function localizeEmailValidation(input) {
    input.addEventListener('input', () => input.setCustomValidity(''));
    input.addEventListener('invalid', () => {
      input.setCustomValidity('');
      if (input.validity.valueMissing) input.setCustomValidity(t('Please enter your email address.'));
      else if (input.validity.typeMismatch) input.setCustomValidity(t('Please enter a valid email address.'));
    });
  }
  const privacyUrl = document.currentScript?.dataset.privacyUrl || '../../privacy.html';
  // OS has no email/review service configured. Never use hosted credentials.
  const config = { enabled: false, siteKey: '', endpoint: '' };
  function getFormName() {
    // Keep this identifier format in sync with mail.php (maximum 64 characters).
    const validName = name => typeof name === 'string' && name.length <= 64
      && /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(name);
    const pageForm = location.pathname.match(/\/form\/([^/]+)(?:\/|$)/)?.[1];
    if (validName(pageForm)) return pageForm;
    const savedForms = new Set();
    try {
      // Read key names only. Match numbered data/status keys, not unrelated preferences.
      for (const key of Object.keys(localStorage)) {
        const match = key.match(/^([a-z][a-z0-9-]*?)(?:Valid)?-\d+$/);
        if (!match) continue;
        let name = match[1];
        // Compact prefixes such as i907 and i130a become i-907 and i-130a.
        if (!name.includes('-')) name = name.replace(/^([a-z]+)(\d)/, '$1-$2');
        if (/\d/.test(name) && validName(name)) savedForms.add(name);
      }
    } catch (_) { return ''; }
    // Never guess which form is active when several are saved.
    return savedForms.size === 1 ? [...savedForms][0] : '';
  }
  let shown = false;
  let pending = null;
  let accepted = false;
  let turnstileLoader;

  function loadVerification() {
    if (window.turnstile) return Promise.resolve();
    if (turnstileLoader) return turnstileLoader;
    turnstileLoader = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      const timer = setTimeout(() => fail(), 15000);
      function fail() {
        clearTimeout(timer);
        script.remove();
        turnstileLoader = null;
        reject(new Error(t("Verification could not load. Check your connection and retry.")));
      }
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => { clearTimeout(timer); window.turnstile ? resolve() : fail(); };
      script.onerror = fail;
      document.head.append(script);
    });
    return turnstileLoader;
  }

  function requireEmail() {
    if (!config.enabled) return Promise.resolve(true);
    if (accepted) return Promise.resolve(true);
    if (pending) return pending;
    pending = new Promise(resolve => {
      const previousFocus = document.activeElement;
      const dialog = document.createElement('dialog');
      dialog.setAttribute('aria-labelledby', 'fv-email-heading');
      dialog.setAttribute('aria-describedby', 'fv-email-description');
      dialog.style.cssText = 'box-sizing:border-box;width:min(540px,calc(100% - 2rem));max-height:90vh;overflow:auto;border:1px solid #cce6dd;border-radius:20px;padding:2rem;color:#213c33;background:#fff;box-shadow:0 20px 70px #0004;';
      dialog.innerHTML = `
        <h2 id="fv-email-heading" class="h4">${t("Enter your email to continue")}</h2>
        <p id="fv-email-description">${t("An email address is required to generate your PDF. We’ll use it to send a review invitation from Fillvisa. Leaving a review is optional.")}</p>
        <form>
          <label for="fv-email" class="form-label">${t("Email address")}</label>
          <input id="fv-email" class="form-control mb-3" type="email" autocomplete="email" maxlength="254" required aria-describedby="fv-email-privacy">
          <p id="fv-email-privacy" class="small">${t("Your immigration form answers and PDF stay in your browser and are not sent with this request. No newsletters. We store your email address, form name, and submission time to request feedback. By continuing, you agree to receive a review invitation from Fillvisa.")} <a href="${privacyUrl}" target="_blank" rel="noopener noreferrer">${t("Privacy policy (opens in a new tab)")}</a>.</p>
          <div class="fv-email-verification mb-3"></div>
          <p role="status" aria-live="polite"></p>
          <div class="d-flex flex-wrap gap-2">
            <button type="submit" class="btn btn-primary" disabled>${t("Continue to PDF preview")}</button>
            <button type="button" class="btn btn-outline-secondary" data-retry hidden>${t("Retry verification")}</button>
            <button type="button" class="btn btn-link" data-cancel>${t("Back to form")}</button>
          </div>
        </form>`;
      document.body.append(dialog);
      const form = dialog.querySelector('form');
      localizeEmailValidation(form.querySelector('input'));
      const input = form.querySelector('input');
      const submit = form.querySelector('[type=submit]');
      const retry = form.querySelector('[data-retry]');
      const cancel = form.querySelector('[data-cancel]');
      const status = form.querySelector('[role=status]');
      let widget, token = '', busy = false, closed = false;
      const expire = () => { token = ''; submit.disabled = true; };
      function finish(success) {
        if (closed) return;
        closed = true;
        if (widget !== undefined) window.turnstile.remove(widget);
        input.value = '';
        dialog.close();
        dialog.remove();
        previousFocus?.focus();
        resolve(success);
      }
      cancel.addEventListener('click', () => { if (!busy) finish(false); });
      dialog.addEventListener('cancel', event => { event.preventDefault(); if (!busy) finish(false); });
      async function verify() {
        retry.hidden = true;
        expire();
        status.textContent = t("Loading verification…");
        try {
          await loadVerification();
          if (closed) return;
          if (widget !== undefined) window.turnstile.remove(widget);
          widget = window.turnstile.render(form.querySelector('.fv-email-verification'), {
            sitekey: config.siteKey, action: 'review_invite', size: 'flexible', language: locale,
            callback(value) { token = value; submit.disabled = busy; status.textContent = ''; },
            'expired-callback': () => { expire(); retry.hidden = false; status.textContent = t("Verification expired. Please retry."); },
            'error-callback': () => { expire(); retry.hidden = false; status.textContent = t("Verification is unavailable. Please retry."); }
          });
          status.textContent = t("Complete the verification to continue.");
        } catch (error) {
          if (!closed) { status.textContent = t('Verification could not load. Check your connection and retry.'); retry.hidden = false; }
        }
      }
      retry.addEventListener('click', verify);
      form.addEventListener('submit', async event => {
        event.preventDefault();
        input.value = input.value.trim();
        if (busy || !token || !form.reportValidity()) return;
        busy = true;
        submit.disabled = cancel.disabled = input.disabled = true;
        retry.hidden = true;
        status.textContent = t("Saving your request…");
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 45000);
        try {
          const response = await fetch(config.endpoint, {
            method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
            headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
            body: JSON.stringify({ email: input.value, token, consent: true, form: getFormName(), language: locale })
          });
          const result = await response.json();
          if (!response.ok || result.ok !== true) throw new Error(t("The invitation could not be confirmed. Please retry."));
          // Keep only an in-memory success flag; never persist the email address.
          accepted = true;
          finish(true);
        } catch (_) {
          status.textContent = t("We could not save your request. Your PDF has not been generated. Please retry verification and submit again.");
          expire();
          retry.hidden = false;
        } finally {
          clearTimeout(timeout);
          busy = false;
          cancel.disabled = input.disabled = false;
        }
      });
      dialog.showModal();
      input.focus();
      verify();
    }).finally(() => { pending = null; });
    return pending;
  }

  window.FillvisaReviewInvite = {
    requireEmail,
    isPending: () => pending !== null,
    async beforePdf() {
      if (!config.enabled) return true;
      const button = document.getElementById('generatePdfBtn');
      const snapshot = JSON.stringify(Object.keys(localStorage).sort().map(key => [key, localStorage.getItem(key)]));
      const success = await requireEmail();
      const unchanged = snapshot === JSON.stringify(Object.keys(localStorage).sort().map(key => [key, localStorage.getItem(key)]));
      if (success && unchanged) return true;
      if (button?.isConnected) {
        button.disabled = false;
        button.removeAttribute('aria-busy');
        button.textContent = t("Submit PDF");
      }
      if (success && !unchanged) alert(t("Saved answers changed. Please review and submit your form again."));
      return false;
    },
    show(options = {}) {
      if (!config.enabled || !config.siteKey || shown) return;
      const target = options.target || document.getElementById('downloadPdfBtn')?.closest('.border-top');
      if (!target || !target.isConnected) return;
      const isBookmarklet = options.output === 'bookmarklet';
      const unaffectedMessage = isBookmarklet ? t("Your bookmarklet is ready to use.") : t("Your PDF download is unaffected.");
      shown = true;
      const styles = document.createElement('style');
      styles.textContent = `
        .fv-review { max-width: 640px; margin: 2rem auto 0; padding: clamp(1.25rem, 4vw, 2.25rem); text-align: left; border: 1px solid #cce6dd; border-radius: 24px; background: linear-gradient(145deg, #f0faf6, #fff 65%); color: #213c33; box-shadow: 0 12px 32px rgba(24, 78, 57, .07); }
        .fv-review .fv-review-icon { display: inline-flex; align-items: center; justify-content: center; width: 48px; height: 48px; border-radius: 14px; background: #dff3e9; color: #176b4a; margin-bottom: 1rem; }
        .fv-review h3 { color: #163e2e; font-size: clamp(1.35rem, 3vw, 1.65rem); line-height: 1.3; margin-bottom: .75rem; }
        .fv-review p { line-height: 1.65; }
        .fv-review a { color: #176b4a; text-decoration: underline; text-underline-offset: 3px; }
        .fv-review .form-control { border-radius: 12px; min-height: 48px; background: #fff; color: #213c33; border-color: #a8c4b8; }
        .fv-review .form-control:focus { border-color: #176b4a; box-shadow: 0 0 0 3px rgba(23, 107, 74, .15); }
        .fv-review .fv-review-note { font-size: .85rem; color: #4c655b; }
        .fv-review .fv-review-actions { display: flex; flex-wrap: wrap; gap: .5rem; align-items: center; }
        .fv-review .fv-review-send { background: #176b4a; border-color: #176b4a; color: #fff; border-radius: 12px; padding: .75rem 1.1rem; }
        .fv-review .fv-review-send:hover { background: #105136; }
        .fv-review .fv-review-dismiss { color: #4c655b; }
        .fv-review .review-verification { min-height: 65px; }
        .fv-review [role=status]:empty { display: none; }
        .fv-review-success { text-align: center; }
        .fv-review-success .fv-review-icon { width: 64px; height: 64px; border-radius: 50%; }
        .fv-review-success p { max-width: 440px; margin-left: auto; margin-right: auto; }
      `;
      document.head.append(styles);
      const panel = document.createElement('section');
      panel.className = 'fv-review';
      panel.setAttribute('aria-labelledby', 'reviewInviteHeading');
      panel.innerHTML = `
        <span class="fv-review-icon" aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1 6.2-5.6-3-5.6 3 1-6.2L1.9 9.6l6.3-.9Z"/></svg></span>
        <h3 id="reviewInviteHeading">${t("Could you leave a review of Fillvisa?")}</h3>
        <p>${t("Your honest feedback helps others know what to expect. Your review will appear on")} <a href="https://www.trustpilot.com/review/fillvisa.com" target="_blank" rel="noopener noreferrer">${t("Trustpilot, where you can also read previous reviews")}<span class="visually-hidden">${t(" (opens in a new tab)")}</span></a>.</p>
        <p>${t("Enter your email for a review invitation from Fillvisa. If you have already requested one, we will not send another.")}</p>
        <form>
          <label for="reviewInviteEmail" class="form-label">${t("Email address")}</label>
          <input id="reviewInviteEmail" class="form-control mb-3" type="email" placeholder="${t("you@example.com")}" autocomplete="email" maxlength="254" required aria-describedby="reviewInvitePrivacy">
          <p id="reviewInvitePrivacy" class="fv-review-note">${t("No newsletters.")} ${isBookmarklet ? t("Your saved form answers are not sent with this request.") : t("Your immigration form answers and PDF stay in your browser.")} ${t("We store your email address, form name, and submission time. By requesting an invitation, you agree to receive a review invitation from Fillvisa.")}</p>
          <div class="review-verification mb-3"></div>
          <div class="fv-review-actions">
            <button type="submit" class="btn fv-review-send" disabled>${t("Email me a review invitation")}</button>
            <button type="button" class="btn fv-review-dismiss">${t("No thanks")}</button>
          </div>
          <p role="status" aria-live="polite" class="mt-3 mb-0"></p>
        </form>`;
      target.after(panel);
      const form = panel.querySelector('form');
      localizeEmailValidation(form.querySelector('input'));
      const submit = form.querySelector('[type=submit]');
      const status = form.querySelector('[role=status]');
      let token = '';
      let widget;
      let busy = false;
      form.querySelector('[type=button]').addEventListener('click', () => {
        if (widget !== undefined) window.turnstile.remove(widget);
        panel.remove();
      });
      const expire = () => { token = ''; submit.disabled = true; };
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = () => {
        if (!panel.isConnected) return;
        widget = window.turnstile.render(panel.querySelector('.review-verification'), {
          sitekey: config.siteKey, action: 'review_invite', size: 'flexible', language: locale,
          callback(value) { token = value; submit.disabled = busy; },
          'expired-callback': expire,
          'error-callback': () => { expire(); status.textContent = `${t("Verification is unavailable.")} ${unaffectedMessage}`; }
        });
      };
      script.onerror = () => { status.textContent = `${t("Feedback invitations are unavailable.")} ${unaffectedMessage}`; };
      document.head.append(script);
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (busy || !token || !form.reportValidity()) return;
        busy = true;
        submit.disabled = true;
        status.textContent = t("Saving your request…");
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 45000);
        try {
          const response = await fetch(config.endpoint, {
            method: 'POST', credentials: 'omit', referrerPolicy: 'no-referrer',
            headers: { 'Content-Type': 'application/json' }, signal: controller.signal,
            body: JSON.stringify({ email: form.querySelector('input').value.trim(), token, consent: true, form: getFormName(), language: locale })
          });
          const result = await response.json();
          if (!response.ok || !result.ok) throw new Error(result.message || t("Request unavailable."));
          form.querySelector('input').value = '';
          window.turnstile.remove(widget);
          widget = undefined;
          panel.classList.add('fv-review-success');
          panel.innerHTML = `
            <span class="fv-review-icon" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg></span>
            <h3 id="reviewInviteHeading" tabindex="-1">${t("Thank you for helping Fillvisa grow!")}</h3>
            <p>${t("Your request is saved. Fillvisa sends one review invitation per email address; repeat requests will not send another.")}</p>
            <p class="fv-review-note mb-0">${t("Your honest review helps the next person find Fillvisa and know what to expect.")}</p>`;
          panel.querySelector('h3').focus({ preventScroll: true });
        } catch (error) {
          status.textContent = `${t("We could not confirm your request.")} ${unaffectedMessage}`;
          expire();
          if (widget !== undefined && panel.isConnected) window.turnstile.reset(widget);
        } finally { clearTimeout(timeout); busy = false; }
      });
    }
  };
})();
