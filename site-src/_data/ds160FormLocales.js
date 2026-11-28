const fs = require('node:fs');
const path = require('node:path');
const steps = ["personal-1", "personal-2", "travel", "companion", "previous-usa-travel", "address-phone", "passport", "us-contact", "family", "spouse", "present-work", "previous-work", "additional-work", "security", "automate"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/usa-ds160/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./ds160Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('DS-160 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`DS-160 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `ds160-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/usa-ds160/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
