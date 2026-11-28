const fs = require('node:fs');
const path = require('node:path');
const steps = ['info-attorney', 'info-eligibility', 'notice', 'client-consent', 'sign-attorney', 'download'];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/g-28/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./g28Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('G-28 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`G-28 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `g28-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/g-28/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
