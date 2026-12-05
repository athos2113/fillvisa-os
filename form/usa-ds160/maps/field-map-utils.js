/* Shared constructors and normal-form validation for the DS-160 field maps. */
window.DS160Map = (() => {
  const value = id => document.getElementById(id)?.value.trim() || '';
  const checked = id => !!document.getElementById(id)?.checked;
  const elements = rule => rule.ids.map(id => document.getElementById(id)).filter(Boolean);
  const rule = (ids, validate, message, condition) => ({id:ids[0], ids, required:true, validate, message, condition});
  const required = (id, message, condition) => rule([id], () => !!value(id), message, condition);
  const choice = (yes, no, message, condition) => rule([yes,no], () => checked(yes) || checked(no), message, condition);
  const date = (ids, message, condition, yearFormat = false) => rule(ids, () => ids.every(id => !!value(id)) && (!yearFormat || /^\d{4}$/.test(value(ids[2]))), message, condition);
  const exempt = (id, toggle, message, condition) => rule([id,toggle], () => checked(toggle) || !!value(id), message, condition);
  function validate(fields) {
    document.querySelectorAll('.ds160-map-feedback').forEach(el => el.remove());
    const errors = [];
    for (const field of fields) {
      const inputs = elements(field);
      const active = (!field.condition || field.condition()) && inputs.some(el => !el.disabled && el.getClientRects().length);
      const valid = !active || !!field.validate(value(field.id));
      inputs.forEach(el => {
        el.classList.toggle('is-invalid', !valid);
        el.classList.toggle('is-valid', active && valid);
        if (!valid) el.setAttribute('aria-invalid','true'); else el.removeAttribute('aria-invalid');
      });
      if (!valid) {
        errors.push(field);
        const message = document.createElement('p'); message.className = 'ds160-map-feedback text-danger mt-2';
        message.textContent = window.FillvisaI18n?.t(field.message) ?? field.message;
        (inputs[0].closest('.mb-3, .mb-4') || inputs[0].parentElement).append(message);
      }
    }
    return errors;
  }
  function submit(fields, key) {
    const errors = validate(fields);
    localStorage.setItem(key, String(!errors.length));
    if (errors.length) {
      elements(errors[0]).find(el => !el.disabled && el.getClientRects().length)?.focus();
      ds160Alert('Please fix the following issues:\n\n' + errors.map(field => field.message).join('\n'));
    } else {
      if (typeof saveFormToLocalStorage === 'function') saveFormToLocalStorage();
      ds160Alert('✅ Form validated successfully.');
    }
    updateSidebarStatus(); updateMobileNavStatus();
  }
  return {value, checked, rule, required, choice, date, exempt, validate, submit};
})();
