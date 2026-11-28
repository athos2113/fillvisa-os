const fs = require('node:fs');
const path = require('node:path');
const steps = ["info-about-you", "beneficiary-info", "other-info", "bio-info", "petitioner-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-129f/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i129fLocales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-129F locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-129F ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i129f-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-129f/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
