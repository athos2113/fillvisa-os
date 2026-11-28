const fs = require('node:fs');
const path = require('node:path');
module.exports = () => {
  const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/demo', `${locale}.json`), 'utf8'));
  const english = read('en');
  return require('./homeLocales')().map(home => {
    const pageCopy = read(home.locale);
    for (const key of Object.keys(english)) if (typeof pageCopy[key] !== 'string' || !pageCopy[key].trim()) throw new Error(`Demo: missing ${key}`);
    for (const key of Object.keys(pageCopy)) if (!(key in english)) throw new Error(`Demo: unknown ${key}`);
    const rootPath = home.locale === 'es' ? '../../' : '../';
    const homePath = rootPath + (home.locale === 'es' ? 'es/' : '');
    const canonical = `https://fillvisa.com/${home.locale === 'es' ? 'es/' : ''}demo/`;
    return {...home, rootPath, homePath, canonical, pageCopy,
      output: `${home.locale === 'es' ? 'es/' : ''}demo/index.html`,
      messages: Object.fromEntries(Object.keys(english).map(key => [english[key], pageCopy[key]])),
      pageSchema: {'@type':'WebPage', name:pageCopy.text_0, description:pageCopy['meta.description']}
    };
  });
};
