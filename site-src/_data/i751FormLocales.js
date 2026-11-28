const fs = require('node:fs');
const path = require('node:path');
const steps = ["info-about-you", "biographic-info", "basis-for-petition", "spouse-details", "children-info", "accommodations", "petitioner-info", "spouse-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-751/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i751Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-751 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-751 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i751-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-751/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
