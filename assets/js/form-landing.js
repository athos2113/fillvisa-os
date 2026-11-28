/* Shared start/resume behavior; translations and destinations come from Eleventy. */
(() => {
  'use strict';
  const element = document.getElementById('landing-config');
  if (!element) return;
  const config = JSON.parse(element.textContent);
  const ownsKey = key => key.startsWith(config.formPrefix) || key.startsWith(config.validPrefix);
  const hasSavedData = () => {
    try { return Object.keys(localStorage).some(ownsKey); }
    catch { return false; }
  };
  const edit = document.getElementById('editBtn');
  const updateResume = () => { edit.style.display = hasSavedData() ? 'inline-block' : 'none'; };
  updateResume();
  window.addEventListener('storage', updateResume);
  document.getElementById('createNewBtn').addEventListener('click', () => {
    if (hasSavedData()) {
      if (!window.confirm(config.confirmReset)) return;
      // Only the selected form's saved data is cleared after explicit confirmation.
      Object.keys(localStorage).filter(ownsKey).forEach(key => localStorage.removeItem(key));
    }
    window.location.href = config.applicationUrl;
  });
  edit.addEventListener('click', () => { window.location.href = config.applicationUrl; });
  window.FillvisaSimpleCitizen?.mount(config.referral);
})();
