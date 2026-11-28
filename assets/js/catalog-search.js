/* Enhance pre-rendered catalog cards; all content and links work without JavaScript. */
(() => {
  'use strict';
  const input = document.getElementById('searchInput');
  const container = document.getElementById('formCards');
  const data = document.getElementById('catalog-search-data');
  if (!input || !container || !data) return;
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const records = JSON.parse(data.textContent).map(record => ({...record, search: normalize(record.search)}));
  const fuse = typeof Fuse === 'function' ? new Fuse(records, {keys: ['search'], threshold: 0.3, ignoreLocation: true}) : null;
  const cards = Array.from(container.querySelectorAll('[data-form-slug]'));
  const empty = document.getElementById('catalog-empty');
  const status = document.getElementById('catalog-result-count');
  function filter() {
    const query = normalize(input.value.trim());
    const results = !query ? records : fuse ? fuse.search(query).map(result => result.item)
      : records.filter(record => query.split(/\s+/).every(word => record.search.includes(word)));
    const visible = new Set(results.map(record => record.slug));
    cards.forEach(card => { card.hidden = !visible.has(card.dataset.formSlug); });
    container.querySelectorAll('[data-catalog-group]').forEach(group => {
      group.hidden = !Array.from(group.querySelectorAll('[data-form-slug]')).some(card => !card.hidden);
    });
    empty.hidden = visible.size !== 0;
    status.textContent = `${status.dataset.label} ${visible.size}`;
  }
  input.addEventListener('input', filter);
  input.closest('form').addEventListener('submit', event => { event.preventDefault(); filter(); });
})();
