const fs = require('node:fs');
const path = require('node:path');
const site = require('./site');
module.exports = () => {
  const read = name => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/open', `${name}.json`), 'utf8'));
  const english = read('en'), structure = read('structure');
  return require('./homeLocales')().map(home => {
    const pageCopy = read(home.locale);
    for (const key of Object.keys(english)) if (typeof pageCopy[key] !== 'string' || !pageCopy[key].trim()) throw new Error(`Open index: missing ${key}`);
    for (const key of Object.keys(pageCopy)) if (!(key in english)) throw new Error(`Open index: unknown ${key}`);
    const rootPath = home.locale === 'es' ? '../../' : '../';
    const homePath = rootPath + (home.locale === 'es' ? 'es/' : '');
    const canonical = `${site.url}${home.locale === 'es' ? 'es/' : ''}open/`;
    return {...home, rootPath, homePath, canonical, pageCopy,
      output:`${home.locale === 'es' ? 'es/' : ''}open/index.html`,
      pageSchema:{'@type':'CollectionPage', name:pageCopy.text_0, description:pageCopy['meta.description'],
        breadcrumb:{'@type':'BreadcrumbList', itemListElement:[
          {'@type':'ListItem',position:1,name:home.copy.home,item:`${site.url}${home.locale === 'es' ? 'es/' : ''}`},
          {'@type':'ListItem',position:2,name:pageCopy.text_4,item:canonical}]},
        mainEntity:{'@type':'ItemList',numberOfItems:structure.links.length,itemListElement:structure.links.map((link,i)=>({
          '@type':'ListItem',position:i+1,name:pageCopy[link.titleKey],url:`${site.url}${home.locale === 'es' && require('./openPages').includes(link.filename.replace(/\.html$/, '')) ? 'es/' : ''}open/${link.filename}`}))},
        hasPart:{'@type':'FAQPage','@id':`${canonical}#faq`,inLanguage:home.locale,mainEntity:structure.faq.map(faq=>({
          '@type':'Question',name:pageCopy[faq.questionKey],acceptedAnswer:{'@type':'Answer',text:pageCopy[faq.answerKey]}}))}
      }
    };
  });
};
