const fs = require('node:fs');
const path = require('node:path');

module.exports = () => {
  const read = lang => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/home', `${lang}.json`), 'utf8'));
  const english = read('en');
  return ['en', 'es'].map(locale => {
    const copy = read(locale);
    const missing = Object.keys(english).filter(key => typeof copy[key] !== 'string' || !copy[key].trim());
    const extra = Object.keys(copy).filter(key => !(key in english));
    if (missing.length || extra.length) throw new Error(`${locale}: missing translations: ${missing}; unknown keys: ${extra}`);
    const canonical = `https://fillvisa.com/${locale === 'es' ? 'es/' : ''}`;
    const title = copy.fillvisa_free_private_open_source_immigration_form_tools;
    const description = copy.fillvisa_helps_immigrants_prepare_official_uscis_and_visa_pd;
    return {
      locale, copy, canonical,
      messages: Object.fromEntries(['no_changelog_posts_found', 'loading_changelog', 'unable_to_load_changelog_right_now', 'unable_to_load_recent_posts', 'untitled', 'update', 'article', 'fillvisa_team', 'avatar'].map(key => [key, copy[key]])),
      output: locale === 'es' ? 'es/index.html' : 'index.html',
      rootPath: locale === 'es' ? '../' : './',
      dateLocale: locale === 'es' ? 'es' : 'en-US',
      ogLocale: locale === 'es' ? 'es_ES' : 'en_US',
      alternateOgLocale: locale === 'es' ? 'en_US' : 'es_ES',
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          { '@type': 'Organization', '@id': 'https://fillvisa.com/#organization', name: 'Fillvisa', url: 'https://fillvisa.com/' },
          { '@type': 'WebSite', '@id': 'https://fillvisa.com/#website', name: 'Fillvisa', url: 'https://fillvisa.com/', inLanguage: ['en', 'es'], publisher: { '@id': 'https://fillvisa.com/#organization' } },
          { '@type': 'WebPage', '@id': `${canonical}#webpage`, url: canonical, name: title, description, inLanguage: locale, isPartOf: { '@id': 'https://fillvisa.com/#website' } }
        ]
      }
    };
  });
};
