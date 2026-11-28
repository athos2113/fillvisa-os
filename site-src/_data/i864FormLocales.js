const fs = require('node:fs');
const path = require('node:path');
const steps = ["affidavit-support", "sponsor-info", "principal-immigrant-info", "sponsor-immigrant-info", "household-size", "income", "asset-supplement", "sponsor-signature", "interpreter-info", "preparer-info", "download"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-864/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i864Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-864 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-864 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i864-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-864/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
