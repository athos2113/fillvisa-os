const fs = require('node:fs');
const path = require('node:path');

module.exports = function (eleventyConfig) {
  eleventyConfig.setNunjucksEnvironmentOptions({ autoescape: true, throwOnUndefined: true });
  eleventyConfig.addFilter('jsonLd', value => JSON.stringify(value).replace(/</g, '\\u003c'));
  eleventyConfig.addWatchTarget('./site-src/content/');
  eleventyConfig.addWatchTarget('./site-config/');
  eleventyConfig.addFilter('siteSchema', require('./site-src/lib/site-schema')); 
  eleventyConfig.addWatchTarget('./form/form-data.json');
  eleventyConfig.addWatchTarget('./form/ar-11/locales/');
  eleventyConfig.addWatchTarget('./form/g-1145/locales/');
  eleventyConfig.addWatchTarget('./form/g-1450/locales/');
  eleventyConfig.addWatchTarget('./form/g-1650/locales/');
  eleventyConfig.addWatchTarget('./form/g-28/locales/');
  eleventyConfig.addWatchTarget('./form/i-90/locales/');
  eleventyConfig.addWatchTarget('./form/i-129/locales/');
  eleventyConfig.addWatchTarget('./form/i-129f/locales/');
  eleventyConfig.addWatchTarget('./form/i-130/locales/');
  eleventyConfig.addWatchTarget('./form/i-130a/locales/');
  eleventyConfig.addWatchTarget('./form/i-140/locales/');
  eleventyConfig.addWatchTarget('./form/i-539/locales/');
  eleventyConfig.addWatchTarget('./form/i-751/locales/');
  eleventyConfig.addWatchTarget('./form/i-765/locales/');
  eleventyConfig.addWatchTarget('./form/i-864/locales/');
  eleventyConfig.addWatchTarget('./form/i-907/locales/');
  eleventyConfig.addWatchTarget('./form/i-485/locales/');
  eleventyConfig.addWatchTarget('./form/i-912/locales/');
  eleventyConfig.addWatchTarget('./form/n-400/locales/');
  eleventyConfig.addWatchTarget('./form/usa-ds160/locales/');
  // Never point Eleventy at the repository root: it also contains the live applications.
  // Only these generated outputs may be copied into the existing static site.
  eleventyConfig.on('eleventy.after', () => {
    for (const file of [...require('./site-config/published-pages.json'), 'sitemap.xml', 'robots.txt', 'llms.txt']) {
      const destination = path.join(__dirname, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(path.join(__dirname, '_site', file), destination);
    }
  });
  return {
    dir: { input: 'site-src', includes: '_includes', data: '_data', output: '_site' },
    templateFormats: ['njk'],
    htmlTemplateEngine: 'njk'
  };
};
