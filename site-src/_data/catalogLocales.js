const fs = require('node:fs');
const path = require('node:path');
const homeLocales = require('./homeLocales');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, file), 'utf8'));

function assertTranslations(reference, translated, prefix = '') {
  for (const key of Object.keys(reference)) {
    const label = `${prefix}${key}`;
    if (typeof reference[key] === 'object') {
      if (!translated[key] || typeof translated[key] !== 'object') throw new Error(`Missing translation: ${label}`);
      assertTranslations(reference[key], translated[key], `${label}.`);
    } else if (typeof translated[key] !== 'string' || !translated[key].trim()) {
      throw new Error(`Missing translation: ${label}`);
    }
  }
  for (const key of Object.keys(translated)) {
    if (!(key in reference)) throw new Error(`Unknown translation: ${prefix}${key}`);
  }
}

module.exports = () => {
  const forms = read('../../form/form-data.json');
  const translations = read('../content/catalog/forms.es.json');
  const english = read('../content/catalog/en.json');
  const slugs = new Set(forms.map(form => form.slug));
  if (slugs.size !== forms.length) throw new Error('Duplicate catalog form slug');
  for (const slug of Object.keys(translations)) if (!slugs.has(slug)) throw new Error(`Unknown translated form: ${slug}`);
  for (const form of forms) {
    assertTranslations({ subtitle: form.subtitle, description: form.description, ...(translations[form.slug]?.title ? { title: form.title } : {}) }, translations[form.slug] || {}, `${form.slug}.`);
  }
  return homeLocales().map(home => {
    const locale = home.locale;
    const catalog = read(`../content/catalog/${locale}.json`);
    assertTranslations(english, catalog);
    const rootPath = locale === 'es' ? '../../' : '../';
    const homePath = rootPath + (locale === 'es' ? 'es/' : '');
    const canonical = `https://fillvisa.com/${locale === 'es' ? 'es/' : ''}form/`;
    const localizedForms = forms.map(form => {
      const translated = locale === 'es' ? translations[form.slug] : {};
      const active = String(form.active) === 'true';
      const plus = form.plus === true;
      const href = plus && !['g-1450','g-1650','g-28','i-140','i-907'].includes(form.slug)
        ? 'https://plus.fillvisa.com/' : `${rootPath}${locale === 'es' && ['ar-11', 'g-1145', 'g-1450', 'g-1650', 'g-28', 'i-90', 'i-129', 'i-129f', 'i-130', 'i-130a', 'i-140', 'i-539', 'i-751', 'i-765', 'i-864', 'i-907', 'i-485', 'i-912', 'n-400', 'usa-ds160'].includes(form.slug) ? 'es/' : ''}form/${form.slug}/`;
      return { ...form, ...translated, active, plus, href,
        search: [form.title, translated.title || '', translated.subtitle || form.subtitle, translated.description || form.description,
          ...form.categories.map(category => catalog.categoryNames[category] || category)].join(' ') };
    });
    const groups = [
      { id: 'public', title: '', forms: localizedForms.filter(form => form.active && !form.plus) },
      { id: 'plus', title: catalog.plus, forms: localizedForms.filter(form => form.active && form.plus) },
      { id: 'soon', title: catalog.soon, forms: localizedForms.filter(form => !form.active) }
    ];
    return { ...home, catalog, rootPath, homePath, canonical, groups,
      englishUrl: 'https://fillvisa.com/form/', spanishUrl: 'https://fillvisa.com/es/form/',
      output: locale === 'es' ? 'es/form/index.html' : 'form/index.html',
      searchData: localizedForms.map(({slug, search}) => ({slug, search})),
      categories: Object.entries(catalog.categoryNames).filter(([slug]) => slug !== 'perm').map(([slug, title]) => ({slug, title})),
      schema: { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${canonical}#webpage`,
        url: canonical, name: catalog.title, description: catalog.description, inLanguage: locale,
        isPartOf: { '@id': 'https://fillvisa.com/#website' },
        mainEntity: { '@type': 'ItemList', itemListElement: groups.flatMap(group => group.forms).filter(form => form.active).map((form, i) => ({
          '@type': 'ListItem', position: i + 1, name: `${form.title} — ${form.subtitle}`,
          url: new URL(form.href, canonical).href
        })) }
      }
    };
  });
};
