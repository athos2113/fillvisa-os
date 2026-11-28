const fs = require('node:fs');
const path = require('node:path');
const steps = ["basis-for-request", "info-about-you", "applications-petitions", "means-tested-benefits", "income", "financial-hardship", "requestor-info", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-912/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i912Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-912 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-912 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i912-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-912/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
