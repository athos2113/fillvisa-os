const fs = require('node:fs');
const path = require('node:path');
const steps = ["additional", "attachment", "beneficiary", "declaration", "download", "e", "employment", "export", "h", "h1", "h2", "h3", "hdata", "l", "op", "petitioner", "preparer", "processing", "q", "r", "review", "setup", "trade"];
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/i-129/locales', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./i129Locales')().flatMap(version => {
    const formCopy = read(version.locale);
    if (Object.keys(formCopy).length !== Object.keys(english).length) throw new Error('I-129 locale key mismatch');
    for (const key of Object.keys(english)) {
      if (typeof formCopy[key] !== 'string' || !formCopy[key].trim()) throw new Error(`I-129 ${version.locale}: missing ${key}`);
    }
    return steps.map(step => ({...version, formCopy, filename: `${step}.html`,
      templatePath: `i129-${step}.njk`,
      output: `${version.locale === 'es' ? 'es/' : ''}form/i-129/${step}.html`,
      canonical: `${version.canonical}${step}.html`
    }));
  });
};
