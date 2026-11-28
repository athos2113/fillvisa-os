const site = require('../_data/site');
module.exports = version => {
  const organizationId = `${site.url}#organization`, websiteId = `${site.url}#website`;
  let page;
  if (version.formCopy) {
    const step = (version.filename || version.output.split('/').pop()).replace(/\.html$/, '');
    page = {'@type':'WebPage', name:version.formCopy[`meta.title.${step}`] || version.formCopy['meta.title'],
      description:version.formCopy['meta.description']};
  } else {
    const existing = version.pageSchema || version.schema;
    page = existing?.['@graph'] ? existing['@graph'].find(node => node['@type'] === 'WebPage') : existing;
  }
  page = {...page};
  delete page['@context'];
  const canonical = version.formCanonical || version.canonical;
  page['@id'] = `${canonical}#webpage`;
  page.url = canonical;
  page.inLanguage = version.locale;
  page.isPartOf = {'@id':websiteId};
  return {'@context':'https://schema.org', '@graph':[
    {'@type':'Organization', '@id':organizationId, name:site.name, url:site.url,
      logo:new URL(site.logoPath, site.url).href, email:site.email, sameAs:[site.sourceUrl]},
    {'@type':'WebSite', '@id':websiteId, name:site.name, url:site.url,
      description:site.description[version.locale], inLanguage:site.languages, publisher:{'@id':organizationId}},
    page
  ]};
};
