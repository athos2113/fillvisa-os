const fs = require('node:fs');
const path = require('node:path');
const homeLocales = require('./homeLocales');
const pages = ['about', 'install', 'privacy', 'support'];
module.exports = () => pages.flatMap(page => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../content', page, `${locale}.json`), 'utf8'));
  const english = read('en');
  return homeLocales().map(home => {
    const pageCopy = read(home.locale);
    for (const key of Object.keys(english)) if (typeof pageCopy[key] !== 'string' || !pageCopy[key].trim()) throw new Error(`${page} ${home.locale}: missing ${key}`);
    for (const key of Object.keys(pageCopy)) if (!(key in english)) throw new Error(`${page} ${home.locale}: unknown ${key}`);
    const filename = `${page}.html`;
    const output = `${home.locale === 'es' ? 'es/' : ''}${filename}`;
    const canonical = `https://fillvisa.com/${output}`;
    return {...home, pageCopy, filename, output, canonical, templatePath: `content-${page}.njk`,
      pageSchema: {'@context':'https://schema.org', '@type':'WebPage', '@id':`${canonical}#webpage`, url:canonical,
        name:pageCopy.text_0, description:pageCopy['meta.description'], inLanguage:home.locale,
        isPartOf:{'@id':'https://fillvisa.com/#website'}}};
  });
});
