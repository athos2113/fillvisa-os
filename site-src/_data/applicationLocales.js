const fs = require('node:fs');
const path = require('node:path');
const homeLocales = require('./homeLocales');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/applications', file), 'utf8'));
module.exports = () => {
  const records = read('data.json');
  const translations = read('applications.es.json');
  const english = read('en.json');
  const slugs = new Set(records.map(record => record.slug));
  if (slugs.size !== records.length) throw new Error('Duplicate application slug');
  for (const slug of Object.keys(translations)) if (!slugs.has(slug)) throw new Error(`Unknown application translation: ${slug}`);
  for (const record of records) {
    if (!Array.isArray(record.forms) || typeof record.active !== 'boolean') throw new Error(`Invalid application: ${record.slug}`);
    for (const key of ['title', 'subtitle']) if (typeof translations[record.slug]?.[key] !== 'string' || !translations[record.slug][key].trim()) throw new Error(`Missing application translation: ${record.slug}.${key}`);
  }
  return homeLocales().map(home => {
    const applicationCopy = read(`${home.locale}.json`);
    for (const key of Object.keys(english)) if (typeof applicationCopy[key] !== 'string' || !applicationCopy[key].trim()) throw new Error(`Missing application UI translation: ${key}`);
    for (const key of Object.keys(applicationCopy)) if (!(key in english)) throw new Error(`Unknown application UI translation: ${key}`);
    const rootPath = home.locale === 'es' ? '../../' : '../';
    const homePath = rootPath + (home.locale === 'es' ? 'es/' : '');
    const basePath = `${home.locale === 'es' ? 'es/' : ''}applications/`;
    const canonical = `https://fillvisa.com/${basePath}`;
    const applicationData = records.map(record => ({...record, ...(home.locale === 'es' ? translations[record.slug] : {})}));
    const applications = applicationData.map(record => ({...record,
      // Only migrated detail pages use Spanish routes.
      href: `${home.locale === 'es' && require('./applicationPages').includes(record.slug) ? homePath : rootPath}applications/${record.slug}.html`,
      formLabels: record.forms.map(form => form.toUpperCase()).join(', ')
    })).sort((a, b) => Number(b.active) - Number(a.active));
    return {...home, rootPath, homePath, canonical, applicationCopy, applicationData, applications,
      output: `${basePath}index.html`, dataOutput: `${basePath}application-data.json`,
      searchData: applications.map(application => ({slug:application.slug, text:[application.title, application.subtitle, application.slug, ...application.forms].join(' ')})),
      schema: {'@context':'https://schema.org', '@type':'CollectionPage', '@id':`${canonical}#webpage`, url:canonical,
        name:applicationCopy.title, description:applicationCopy.description, inLanguage:home.locale,
        isPartOf:{'@id':'https://fillvisa.com/#website'},
        mainEntity:{'@type':'ItemList', itemListElement:applications.filter(application => application.active).map((application, i) => ({
          '@type':'ListItem', position:i+1, name:application.title, url:new URL(application.href, canonical).href
        }))}}
    };
  });
};
