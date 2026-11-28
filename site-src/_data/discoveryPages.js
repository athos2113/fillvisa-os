const site = require('./site');
const pages = require('../../site-config/published-pages.json');
const extras = require('../../site-config/sitemap-extra-pages.json');
const excluded = file => site.excludedPrefixes.some(prefix => file.replace(/^es\//, '').startsWith(`${prefix}/`));
const route = file => file.replace(/(^|\/)index\.html$/, '$1');
module.exports = () => {
  const files = [...new Set([...pages, ...extras])].filter(file => file.endsWith('.html') && !excluded(file));
  const available = new Set(files);
  return files.map(file => {
    const english = file.replace(/^es\//, '');
    const spanish = `es/${english}`;
    const alternatives = [
      ...(available.has(english) ? [{language:'en', url:new URL(route(english), site.url).href}] : []),
      ...(available.has(spanish) ? [{language:'es', url:new URL(route(spanish), site.url).href}] : [])
    ];
    return {url:new URL(route(file),site.url).href, alternatives:alternatives.length === 2 ? alternatives : []};
  }).sort((a,b) => a.url.localeCompare(b.url));
};
