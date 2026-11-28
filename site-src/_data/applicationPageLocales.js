const fs = require('node:fs');
const path = require('node:path');
const pages = require('./applicationPages');
module.exports = () => require('./homeLocales')().flatMap(home => pages.map(slug => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/application-pages', slug, `${locale}.json`), 'utf8'));
  const english = read('en'), pageCopy = read(home.locale);
  for (const key of Object.keys(english)) if (typeof pageCopy[key] !== 'string' || !pageCopy[key].trim()) throw new Error(`${slug}: missing ${key}`);
  for (const key of Object.keys(pageCopy)) if (!(key in english)) throw new Error(`${slug}: unknown ${key}`);
  const rootPath = home.locale === 'es' ? '../../' : '../';
  const homePath = rootPath + (home.locale === 'es' ? 'es/' : '');
  const filename = `${slug}.html`;
  const output = `${home.locale === 'es' ? 'es/' : ''}applications/${filename}`;
  const canonical = `https://fillvisa.com/${output}`;
  return {...home, rootPath, homePath, filename, output, canonical, pageCopy, templatePath:`application-${slug}.njk`,
    pageSchema:{'@context':'https://schema.org', '@type':'WebPage', '@id':`${canonical}#webpage`, url:canonical,
      name:pageCopy.text_0, description:pageCopy['meta.description'], inLanguage:home.locale,
      isPartOf:{'@id':'https://fillvisa.com/#website'}}};
}));
