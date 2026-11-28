const fs = require('node:fs');
const path = require('node:path');
const steps = ["eligibility-info", "info-about-you", "bio-info", "residence-info", "marital-history", "children-info", "employment-info", "outside-usa", "additional-info", "fee-reduction", "applicant-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/n-400/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./n400Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('N-400 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`N-400 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `n400-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/n-400/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
