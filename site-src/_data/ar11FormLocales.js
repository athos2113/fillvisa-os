const fs = require('node:fs');
const path = require('node:path');
module.exports = () => require('./ar11Locales')().map(version => {
  const formCopy = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/ar-11/locales', `${version.locale}.json`), 'utf8'));
  const english = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/ar-11/locales/en.json'), 'utf8'));
  if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('AR-11 form locale key mismatch');
  for (const key of Object.keys(english)) {
    if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`AR-11 form ${version.locale}: missing ${key}`);
  }
  return {...version, formCopy, output: `${version.locale === 'es' ? 'es/' : ''}form/ar-11/form.html`,
    formCanonical: `${version.canonical}form.html`};
});
