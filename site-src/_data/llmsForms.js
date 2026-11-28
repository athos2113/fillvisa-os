const fs = require('node:fs');
const path = require('node:path');
const site = require('./site');
module.exports = () => {
  const registry = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/form-data.json'), 'utf8'));
  const profiles = require('./formHelp')().profiles;
  const published = new Set(require('../../site-config/published-pages.json'));
  return registry.filter(form => profiles[form.slug] && published.has(`form/${form.slug}/index.html`))
    .map(form => ({title:form.title, subtitle:form.subtitle, url:new URL(`form/${form.slug}/`, site.url).href}));
};
