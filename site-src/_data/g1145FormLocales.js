const fs = require('node:fs');
const path = require('node:path');
module.exports = () => require('./g1145Locales')().map(version => {
  const formCopy = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/g-1145/locales', `${version.locale}.json`), 'utf8'));
  const english = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/g-1145/locales/en.json'), 'utf8'));
  if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('G-1145 form locale key mismatch');
  for (const key of Object.keys(english)) {
    if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`G-1145 form ${version.locale}: missing ${key}`);
  }
  return {...version, formCopy, output: `${version.locale === 'es' ? 'es/' : ''}form/g-1145/form.html`,
    canonical: `${version.canonical}form.html`};
});
