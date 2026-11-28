const fs = require('node:fs');
const path = require('node:path');
const steps = ["info-about-you", "application-type", "processing-info", "disabilities", "applicant-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-90/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i90Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-90 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-90 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i90-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-90/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
