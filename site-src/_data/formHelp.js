const fs = require('node:fs');
const path = require('node:path');
const read = file => JSON.parse(fs.readFileSync(path.join(__dirname, '../content/form-help', file), 'utf8'));
module.exports = () => {
  const en = read('en.json'), es = read('es.json'), profiles = read('profiles.json');
  for (const key of Object.keys(en)) if (typeof es[key] !== 'string' || !es[key].trim()) throw new Error(`Missing form help translation: ${key}`);
  for (const key of Object.keys(es)) if (!(key in en)) throw new Error(`Unknown form help translation: ${key}`);
  const registry = JSON.parse(fs.readFileSync(path.join(__dirname, '../../form/form-data.json'), 'utf8'));
  for (const [slug, profile] of Object.entries(profiles)) {
    const form = registry.find(form => form.slug === slug);
    if (!form || !['pdf','bookmarklet'].includes(profile.output) || !en[profile.storage]) throw new Error(`Invalid form help profile: ${slug}`);
    profile.title = form.title;
  }
  return {en, es, profiles};
};
