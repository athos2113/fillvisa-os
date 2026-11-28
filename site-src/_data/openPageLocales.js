const fs = require('node:fs');
const path = require('node:path');
const site = require('./site');
module.exports = () => require('./homeLocales')().flatMap(home => require('./openPages').map(slug => {
  const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/open-pages', slug, `${name}.json`), 'utf8'));
  const english = read('en'), pageCopy = read(home.locale), structure = read('structure');
  for (const key of Object.keys(english)) if (typeof pageCopy[key] !== 'string' || !pageCopy[key].trim()) throw new Error(`${slug}: missing ${key}`);
  for (const key of Object.keys(pageCopy)) if (!(key in english)) throw new Error(`${slug}: unknown ${key}`);
  const rootPath = home.locale === 'es' ? '../../' : '../';
  const homePath = rootPath + (home.locale === 'es' ? 'es/' : '');
  const filename = `${slug}.html`, output = `${home.locale === 'es' ? 'es/' : ''}open/${filename}`;
  const canonical = new URL(output, site.url).href;
  return {...home, rootPath, homePath, filename, output, canonical, pageCopy, templatePath:`open-${slug}.njk`,
    pageSchema:{'@type':'WebPage', name:pageCopy.text_0, description:pageCopy['meta.description'],lastReviewed:structure.reviewed,
      breadcrumb:{'@type':'BreadcrumbList',itemListElement:[
        {'@type':'ListItem',position:1,name:home.copy.home,item:`${site.url}${home.locale === 'es' ? 'es/' : ''}`},
        {'@type':'ListItem',position:2,name:pageCopy.text_4,item:`${site.url}${home.locale === 'es' ? 'es/' : ''}open/`},
        {'@type':'ListItem',position:3,name:structure.name,item:canonical}]},
      hasPart:{'@type':'FAQPage','@id':`${canonical}#faq`,inLanguage:home.locale,mainEntity:structure.faq.map(faq=>({
        '@type':'Question',name:pageCopy[faq.questionKey],acceptedAnswer:{'@type':'Answer',text:pageCopy[faq.answerKey]}}))}}
  };
}));
