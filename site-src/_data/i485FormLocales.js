const fs = require('node:fs');
const path = require('node:path');
const steps = ["info-about-you", "application-type", "request-for-exemption", "additional-info", "parent-info", "marital-history", "children-info", "biographic-info", "general-eligibility-9a", "general-eligibility-9b", "general-eligibility-9c", "general-eligibility-9d", "general-eligibility-9e", "general-eligibility-9f", "general-eligibility-9g", "applicant-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-485/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i485Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-485 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-485 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i485-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-485/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
