const fs = require('node:fs');
const path = require('node:path');
const steps = ["info-filling", "petition-type", "info-person", "processing-info", "info-petitioner", "info-employment", "info-spouse-children", "petitioner-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-140/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i140Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-140 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-140 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i140-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-140/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
