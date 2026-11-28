const fs = require('node:fs');
const path = require('node:path');
const catalogLocales = require('./catalogLocales');
const read = locale => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/categories', `${locale}.json`), 'utf8'));
module.exports = () => {
  const english = read('en');
  return catalogLocales().flatMap(base => {
    const translated = read(base.locale);
    for (const slug of Object.keys(translated)) if (!(slug in english)) throw new Error(`Unknown category: ${slug}`);
    return Object.entries(english).map(([slug, reference]) => {
      const copy = translated[slug];
      for (const key of Object.keys(reference)) if (typeof copy?.[key] !== 'string' || !copy[key].trim()) throw new Error(`${slug} ${base.locale}: missing ${key}`);
      for (const key of Object.keys(copy)) if (!(key in reference)) throw new Error(`${slug}: unknown ${key}`);
      const groups = base.groups.map(group => ({...group, forms: group.forms.filter(form => form.categories.includes(slug))}));
      const forms = groups.flatMap(group => group.forms);
      const slugs = new Set(forms.map(form => form.slug));
      const filename = `${slug}.html`;
      const output = `${base.locale === 'es' ? 'es/' : ''}form/${filename}`;
      const canonical = `https://fillvisa.com/${output}`;
      return {...base, filename, output, canonical, groups, catalog: {...base.catalog, ...copy},
        englishUrl: `https://fillvisa.com/form/${filename}`, spanishUrl: `https://fillvisa.com/es/form/${filename}`,
        searchData: base.searchData.filter(form => slugs.has(form.slug)),
        schema: {...base.schema, '@id': `${canonical}#webpage`, url:canonical, name:copy.title, description:copy.description,
          mainEntity: {'@type':'ItemList', itemListElement: forms.filter(form => form.active).map((form, i) => ({
            '@type':'ListItem', position:i + 1, name:`${form.title} — ${form.subtitle}`, url:new URL(form.href, canonical).href
          }))}}
      };
    });
  });
};
