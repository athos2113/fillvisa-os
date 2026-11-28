# Public page publishing with Eleventy

The homepage, form catalog and AR-11/G-1145/G-1450/G-1650/G-28/I-90/I-129/I-129F/I-130/I-130A/I-140/I-539/I-751/I-765/I-864/I-907/I-485/I-912/N-400/DS-160 landing and form pages have been migrated. The nine form category pages are also migrated. Other landing pages, questionnaires,
assets, and server files remain in their current locations.

## Daily workflow

Install dependencies with `npm ci` (Node 18 or later). Run `npm run build`, then
`npm run test:home` and `npm run test:catalog`. For automatic rebuilding while editing, run `npm run dev`
and browse the existing MAMP site. This command watches files; it does not start
a separate web server.

- Layout and homepage sections: `_includes/home.njk`
- Shared navigation/footer: `_includes/header.njk` and `_includes/footer.njk`
- Language dropdown: `_includes/language-switcher.njk`
- English text and metadata: `content/home/en.json`
- Spanish text and metadata: `content/home/es.json`
- Locale routes and structured data: `_data/homeLocales.js`

Paths above are relative to this directory. JSON keys are stable identifiers;
keep the same keys when revising wording. Add new keys to both languages.
The build fails on missing/empty translations, extra Spanish keys, or undefined
template variables. English wording changes still need Spanish editorial review;
they are not automatically translated or marked as reviewed.

Eleventy first writes the English and Spanish homepages and catalogs into `_site`.
On a successful build, an explicit 422-file allowlist copies `index.html`,
`es/index.html`, `form/index.html`, `es/form/index.html`, `form/ar-11/index.html`,
`es/form/ar-11/index.html`, `form/ar-11/form.html`, and `es/form/ar-11/form.html` into this repository. Do not edit these generated files directly.
Keep generated files in source control for the existing static deployment workflow.
Deploy them with the existing assets and other site files; `_site` alone is not
a complete deployment of Fillvisa. Only explicitly listed pages are generated; existing application assets are preserved.

The homepage language is determined by its URL, not cookies or local storage.
Switchers use ordinary links and work without JavaScript once their Bootstrap
dropdown is opened. Their links can also be discovered by search engines.
Homepage and catalog links preserve the selected language. Category pages and
form landing pages other than AR-11 stay at their current English URLs until migrated. Relative asset paths also support a MAMP
installation under `/fillvisa/`.

The external blog and changelog remain in English. Spanish headings label these
feeds as English content; loading/error messages and dates are localized. Embedded
screenshots and third-party badges are existing assets, not translated artwork.
Structured data is generated at build time for each homepage, replacing the old
English-only runtime schema on these two pages.

The existing sitemap keeps its current structure and includes the Spanish homepage and catalog.
Language-specific sitemap files can be introduced when more pages are migrated.

## Verification

`npm run test:home` checks generated/published equality, language, canonical and
reciprocal hreflang tags, language switchers, JSON-LD, inline JavaScript syntax,
local destinations/resources, and pre-rendered Spanish content.

## Form catalog

- Layout and cards: `_includes/catalog.njk` and `_includes/catalog-cards.njk`
- Headings, metadata, categories and search labels: `content/catalog/en.json` and `content/catalog/es.json`
- Shared form registry and English card text: `../form/form-data.json`
- Spanish card text: `content/catalog/forms.es.json`, keyed by form slug
- Locale routes and structured data: `_data/catalogLocales.js`

The existing registry remains the source for availability, Plus flags and slugs.
Adding a form requires a Spanish subtitle and description; missing or unknown
translations fail the build. Identifiers stay shared; translated titles are optional
for tools such as the custom form builder. No questionnaire locales are copied.

Cards work without JavaScript. `../assets/js/catalog-search.js` filters the static
cards using localized text and categories. The existing Fuse CDN provides fuzzy
matching, with accent-insensitive keyword matching if unavailable. Search submission
does not reload the page. Category pages retain the original `form-list.js`.

Language switchers use page-specific English/Spanish destinations. Shared navigation
copy comes from the homepage dictionaries, avoiding duplicate translations.
Run `npm run test:catalog` to check pre-rendered cards, availability, translated copy,
local links, canonicals, hreflang, structured data and generated output equality.

## AR-11 landing page

Edit `_includes/ar11.njk` for layout and `content/ar11/en.json` / `es.json` for
page copy, SEO metadata, reset confirmation and optional referral text. The page
uses the same header/footer as the homepage and catalog. Data and routes live in
`_data/ar11Locales.js`; the edition date comes from `../form/form-data.json`.

`../assets/js/form-landing.js` preserves the existing AR-11 storage keys. Resume
opens saved answers; starting over requests confirmation before clearing only
AR-11 data. Landing-page language switching does not change saved answers.
Both CTAs open the matching language’s questionnaire route, without a `lang` query parameter.

External videos and Reddit embeds retain their original language. Local page copy
and referral UI are translated at build time. The Spanish catalog now links to the
Spanish AR-11 landing page. Run `npm run test:ar11-landing` to verify generated
content, local destinations, SEO, edition dates and start/resume/reset behavior.

## AR-11 questionnaire

Edit `_includes/ar11-form.njk` for the shared layout and application code.
Translations reuse `../form/ar-11/locales/en.json` and `es.json`; those files
are watched during development. `_data/ar11FormLocales.js` supplies both routes.
The generated pages use the shared header/footer, and the URL selects the language
regardless of stored preference. The opt-in `data-page-locale` mode in `i18n.js`
translates dynamic messages and navigates between language URLs; other forms retain
their existing query-parameter behavior. Autosave is flushed before switching.
PDF mappings, the PDF template, and dictionaries stay in `form/ar-11/` and are
shared by both pages. Run `npm run test:ar11-form` after building.

## G-1145 and future form migrations

G-1145 follows the AR-11 pattern: `g1145.njk` / `g1145-form.njk`, matching
includes and locale data modules, landing copy in `content/g1145/`, and existing
questionnaire dictionaries in `../form/g-1145/locales/`. Both languages share
field mappings and the original PDF. Generated outputs are `/form/g-1145/`
and `/es/form/g-1145/`, each with `index.html` and `form.html`.

User preference (2026-11-25): reuse the established migration pattern and minimize
compute/testing. Default to one build plus focused checks of the changed pages’
routes, local assets, inline JavaScript syntax and PDF paths. Do not rerun broad
suites or browser workflows unless a specific change or failure warrants it.

For the next form:
- Reuse shared header/footer, `language-switcher.njk`, and `form-landing.js`.
- Use path-based English/Spanish routes and `data-language-control="false"` on
  the i18n loader; language controls belong only in navbar/footer.
- Reuse the existing form dictionaries for build-time text and dynamic messages.
- Keep field IDs, values, validation, storage keys and PDF mapping intact. Flush
  existing autosave before language navigation.
- Resolve dictionary, field-map, PDF and review-gate privacy paths from `rootPath`.
- Add locale watch targets and explicit output allowlist entries; update the
  Spanish catalog route and landing sitemap entry.
- Reuse matching translations, translate only new copy, and correct obvious
  leftover wording copied from other forms. Keep third-party embeds unchanged.
- Edit source templates/dictionaries, then build; do not edit generated HTML.

G-1450 uses the same pattern (`g1450` templates/data, `content/g1450/`, and
existing `form/g-1450/locales/`). Preserve its `g1450-1` / `g1450Valid-1`
storage keys and `maps/form-map.js`. Both landing CTAs share the same reset flow.

G-1650 uses `g1650` templates/data, `content/g1650/`, and existing
`form/g-1650/locales/`. Its ACH fields, `g1650-1` / `g1650Valid-1`
storage keys, signature logic and `maps/form-map.js` remain shared across languages.

## Multi-page forms: G-28

`g28.njk` generates the landing pages. `g28-form.njk` paginates the locale/step
combinations from `_data/g28FormLocales.js`, selecting one shared-language include
per step: info-attorney, info-eligibility, notice, client-consent, sign-attorney,
and download. Existing dictionaries remain in `form/g-28/locales/`.

Relative step links and mobile selector values stay in the current language
folder. Navbar/footer switches point to the equivalent step in the other language.
Editable steps flush existing autosave before navigation; numbered `g28-*` and
`g28Valid-*` keys, signatures, maps and the PDF remain shared. The landing starts
at `info-attorney.html`, not `form.html`. Future multi-page migrations should reuse
this locale/step pagination pattern and check every generated step's routes,
field identifiers and asset paths in one focused pass.

## I-90

`i90.njk` generates the landing pages; `i90-form.njk` paginates eight steps from
`_data/i90FormLocales.js`: info-about-you, application-type, processing-info,
disabilities, applicant-info, interpreter-info, preparer-info, and download.
Each step has its own `i90-<step>.njk` include shared by English and Spanish.
Landing copy lives in `content/i90/`; existing form dictionaries, maps, the
validation-dialog adapter and PDF stay under `form/i-90/`. Preserve the `i90-*`
and `i90Valid-*` storage keys and start at `info-about-you.html`.

The migration used one build and a focused pass across the 18 outputs, checking
routes, assets, PDF paths, inline script syntax and field attributes against the
original pages. No broad browser or regression suite was run.

## I-129: dynamic questionnaire

`i129.njk` generates the landing pages. `i129-form.njk` paginates all 23 workflow
pages through `_data/i129FormLocales.js`, including supplements, review and download.
Start/resume opens `setup.html`. Preserve each page's `data-page` identifier:
`questionnaire.js` uses it to render the selected workflow from `workflow.js`.

The existing controller, maps, `base-form.js`, locales, and download scripts stay
shared in `form/i-129/`. Dynamic questions are translated by the existing i18n
loader, with URL-selected language and no in-form switcher. Setup and field changes
already save immediately; no additional autosave hooks were necessary. Relative
step navigation keeps the language folder. The PDF script accepts `data-pdf-url`
so Spanish download pages fetch the same original PDF; its old relative fallback
remains available to existing callers.

Verification was limited to one build and focused checks of all 48 outputs:
locale/step routes, preserved page identifiers and script dependencies, assets,
PDF path, and JavaScript syntax. No broad browser or regression suite was run.

## I-129F

`i129f.njk` generates the landing pages; `i129f-form.njk` paginates seven form
steps plus download from `_data/i129fFormLocales.js`. Start/resume opens
`info-about-you.html`. Preserve `data-page`, the fixed route in `page.js`,
`i129f-*` / `i129fValid-*` storage, and the existing immediate-save controller.

Existing locales, maps, `form.js`, `page.js`, PDF mapping and vendor fontkit are
shared under `form/i-129f/`. The download template resolves the original PDF
through `rootPath`; `fill-pdf.js` accepts `data-font-root` for Unicode font loading
from Spanish routes, retaining its relative fallback and injectable font loader.

Verification was one build and a focused check of the 18 outputs, including
language/step URLs, script dependencies, page identifiers, PDF/font paths and
JavaScript syntax. No broad browser or regression suite was run.

## I-130

`i130.njk` generates the landing pages; `i130-form.njk` paginates eight form steps
and download from `_data/i130FormLocales.js`. Start/resume opens `relationship.html`.
Landing translations live in `content/i130/`; existing dictionaries, maps, validation
adapter and PDF remain shared under `form/i-130/`. Preserve numbered `i130-*` and
`i130Valid-*` keys. Editable steps flush autosave before navigation, and language
switches preserve the current step. Verification was one build plus focused checks
of the 20 outputs, routes, original field attributes, local assets, PDF path and
inline script syntax. No broad browser or regression suite was run.

## I-130A

`i130a.njk` generates the landing pages; `i130a-form.njk` paginates six form steps
and download from `_data/i130aFormLocales.js`. Start/resume opens `info-about-you.html`.
The existing dictionaries, `form.js`, `page.js`, maps, signatures, immediate autosave
and Part 7 continuation logic remain shared under `form/i-130a/`. Preserve `data-page`
and `i130a-*` / `i130aValid-*` storage keys. The download template resolves the shared
PDF through `rootPath`. Verification: one build and focused checks of all 16 outputs,
page identifiers, script dependencies, language routes, assets, PDF path and inline
JavaScript syntax; no broad browser or regression suite.

## I-140

`i140.njk` generates the landing pages; `i140-form.njk` paginates ten form steps
and download from `_data/i140FormLocales.js`. Start/resume opens `info-filling.html`.
Existing dictionaries, validation adapter, maps, signatures and PDF remain shared
under `form/i-140/`. Preserve numbered `i140-*` / `i140Valid-*` storage keys.
Editable steps flush autosave before navigation; language switching targets the
same step. Landing copy is in `content/i140/`, retaining the Plus positioning.
Verification: one build and focused checks of all 24 outputs, original field
attributes, routes, local assets, PDF path and inline script syntax. No broad
browser or regression suite was run.

## I-539

`i539.njk` generates landing pages; `i539-form.njk` paginates seven form steps
and download from `_data/i539FormLocales.js`. Start/resume opens `info-about-you.html`.
Existing page controllers, maps, validation adapter, signatures and PDF remain
shared under `form/i-539/`. Preserve numbered `i539-*` / `i539Valid-*` keys.
Controllers already save immediately; do not add navigation-save calls that would
unnecessarily invalidate completed sections. Language switches target the same step.
Verification: one build and focused checks of 18 outputs, original field attributes,
script dependencies, routes, local assets, PDF path and inline script syntax.
No broad browser or regression suite was run.

## I-751

`i751.njk` generates landing pages; `i751-form.njk` paginates ten form steps and
download from `_data/i751FormLocales.js`. Start/resume opens `info-about-you.html`.
Preserve `data-page`, the desktop/mobile routes in `page.js`, immediate autosave,
`i751-*` / `i751Valid-*` storage, signatures and Additional Information PDF logic.
Existing locales, maps and controllers remain shared under `form/i-751/`; the
download template resolves the original PDF through `rootPath`. Verification was
one build plus focused checks of 24 outputs, page identifiers, script dependencies,
language routes, assets, PDF path and inline syntax. No broad browser suite.

## I-765

`i765.njk` generates landing pages; `i765-form.njk` paginates five active form steps
and download from `_data/i765FormLocales.js`. Start/resume opens `reason.html`.
The unused legacy `template.html` is not a form step and remains untouched.
Preserve existing dictionaries, validation adapter, maps, signatures and numbered
`i765-*` / `i765Valid-*` keys. Editable pages flush autosave before navigation.
The shared PDF retains its existing filename `fillvisa_i1765_acro.pdf`.
Verification: one build and focused checks of 14 outputs, original field attributes,
script dependencies, routes, assets, PDF path and inline syntax; no broad suite.

## I-864

`i864.njk` generates landing pages; `i864-form.njk` paginates ten form steps and
download from `_data/i864FormLocales.js`. Start/resume opens `affidavit-support.html`.
Existing locales, validation adapter, maps, financial calculations, signatures and
PDF remain shared in `form/i-864/`. Preserve numbered `i864-*` / `i864Valid-*` keys.
Editable steps flush pending autosave before step or language navigation.
Verification: one build plus focused checks of 24 outputs, original field attributes,
script dependencies, language routes, local assets, PDF path and inline syntax.
No broad browser or regression suite was run.

## I-907

`i907.njk` generates landing pages; `i907-form.njk` paginates five form steps and
download from `_data/i907FormLocales.js`. Start/resume opens `person-filling.html`.
Existing locales, validation adapter, maps, signatures and PDF remain shared in
`form/i-907/`. Preserve numbered `i907-*` / `i907Valid-*` storage keys. Editable
pages flush pending autosave before step or language navigation. Landing copy
retains the Plus positioning. Verification: one build plus focused checks of 14
outputs, original field attributes, script dependencies, routes, assets, PDF path
and inline syntax; no broad browser or regression suite.


## I-485

`i485.njk` generates landing pages; `i485-form.njk` paginates 18 form steps and
 download from `_data/i485FormLocales.js`. Start/resume opens `info-about-you.html`.
Existing locales, validation adapter, conditional-field maps (including sections
9a–9g), signatures and PDF remain shared in `form/i-485/`. Preserve numbered
`i485-*` / `i485Valid-*` storage keys. Editable steps flush pending autosave
before step or language navigation. Verification: build and focused checks of
40 outputs, original field attributes, script dependencies, routes, assets,
PDF path and inline syntax; no broad browser or regression suite.


## I-912

`i912.njk` generates landing pages; `i912-form.njk` paginates nine form steps
and download from `_data/i912FormLocales.js`. Start/resume opens
`basis-for-request.html`. Existing locales, conditional workflow, section
controllers, validation, signatures, and PDF mapping remain shared in `form/i-912/`.
The section controller saves immediately on input/change; preserve `i912-*` and
`i912Valid-*` keys. Relative workflow links keep navigation in the current locale.
The download references the shared `fillvisa_i912_acro.pdf` explicitly.
Verification: one build and focused checks of 22 outputs, original field attributes,
language controls, local routes/assets, PDF path, and inline JavaScript syntax.
No broad browser or regression suite was run.


## N-400

`n400.njk` generates landing pages using the shared section-card layout;
`n400-form.njk` paginates 13 form steps and download from
`_data/n400FormLocales.js`. Start/resume opens `eligibility-info.html`.
Existing locales, maps, repeatable sections, validation, signatures, and PDF
remain shared in `form/n-400/`. Preserve `n400-*` / `n400Valid-*` keys.
Editable steps flush pending autosave before step or language navigation.
The download references the shared `fillvisa_n-400-acro.pdf` explicitly.
Corrected legacy `applicant-info.htmll` links in the templates.
Verification: build and focused checks of 30 outputs, original field attributes,
language controls, routes/assets, PDF path, and inline JavaScript syntax.
No broad browser or regression suite was run.


## DS-160

`ds160.njk` generates landing pages; `ds160-form.njk` paginates 14 questionnaire
steps and Automate. Start/resume opens `personal-1.html`. Existing locales and
i18n adapter remain in `form/usa-ds160/`. Preserve `formData-*` / `formValid-*`
keys, input values, preview and bookmarklet scripts. Autosaving steps flush
before navigation; Security retains its existing Submit-based save behavior.
The landing describes the bookmarklet workflow, not PDF generation. Corrected
the legacy extensionless Security link. Verification: build and focused checks
of 32 outputs, original inline scripts and field attributes, language controls,
local routes/assets and JavaScript syntax. No broad browser suite was run.


## About, install, privacy, and support

`content-pages.njk` paginates `_data/contentLocales.js` to produce `about.html`,
`install.html`, `privacy.html`, and `support.html` plus their `/es/` equivalents.
Edit layout in `_includes/content-<page>.njk` and copy in
`content/<page>/en.json` or `es.json`. Both languages share each page template,
navbar, and footer. Locale dictionaries are checked for missing/extra keys.
Existing page layout, IDs, links, and behavior are retained. Privacy policy copy
is translated without changing policy substance or its last-updated date.
Metadata, canonical/hreflang links and WebPage schema are rendered at build time.
Links to these four pages use `homePath` to preserve the visitor's language,
including privacy links in migrated form download pages.
Verification: one build plus focused checks of eight pages for local links and
assets, section IDs, language controls, canonical URLs, schema and inline syntax.


## Form categories

`categories.njk` paginates `_data/categoryLocales.js` for adoption,
citizenship-naturalization, employment, family, green-card, humanitarian,
travel-visa, web-form, and pdf-form. Each has English `/form/<category>.html`
and Spanish `/es/form/<category>.html` outputs.
Category copy lives in `content/categories/en.json` and `es.json`. Layout,
form cards, search, navbar and footer reuse the catalog templates and script.
Category data filters the existing localized catalog groups by the shared
`form/form-data.json` categories, retaining active, Plus and upcoming behavior.
Cards and search records are generated at build time; no runtime registry fetch
is required. Shared category links keep the selected language.
Verification: one build and focused checks of 18 outputs for exact category
membership, search records, language switches, schema, metadata and local assets.


## Applications catalog and registry

`applications.njk` and `application-data.njk` use `_data/applicationLocales.js`
to generate `/applications/index.html`, `/applications/application-data.json`,
and their `/es/applications/` equivalents. Edit registry records (including
English titles/subtitles, slugs, forms, and active flags) in
`content/applications/data.json`, not the generated public JSON. Spanish record
copy is keyed by slug in `content/applications/applications.es.json`; UI copy
is in `content/applications/en.json` and `es.json`.
The public JSON array shape and identifiers are preserved for existing consumers.
Cards render at build time; `assets/js/application-search.js` progressively adds
accent-insensitive search without a registry fetch. Shared navbar/footer and
catalog navigation keep the selected language. Individual application detail
pages retain English URLs until those pages are separately migrated.
Verification: one build, focused checks of both catalogs and JSON outputs (23
records each), and a small search check for accents, form numbers, no results,
and reset. No broad browser suite was run.


## Application detail pages

`application-pages.njk` and `_data/applicationPageLocales.js` build English and
Spanish versions of pages listed in `_data/applicationPages.js`. The first is
`marriage-based-green-card.html`. Edit its shared layout in
`_includes/application-marriage-based-green-card.njk` and its dictionaries in
`content/application-pages/marriage-based-green-card/`.
The existing layout, form list, eligibility text, comparison table and dated
price/source notes are preserved and translated, not independently reverified.
Migrated form links and the application catalog link follow the chosen language.
The catalog uses the shared applicationPages list to select Spanish detail URLs;
unmigrated applications continue to use their existing English pages.
Verification: one build and focused checks of both outputs, section IDs, anchors,
external links, local assets, metadata, language controls and Spanish catalog link.


## Applications temporarily unpublished

The Forms navbar replaces the Applications menu. Application entry templates
(`applications.njk`, `application-data.njk`, `application-pages.njk`) have
`permalink: false`, and application output paths are removed from the explicit
publish allowlist. Application URLs are removed from the sitemap. Older static
pages with copied navigation also link to Forms. All source templates, locale
copy, JSON registry and original application files remain in the project.
The owner is handling the server-side 404 block for `/applications` and
`/es/applications` (including all descendants) manually. No server configuration
was changed here. Original files remain directly accessible until that block is
applied. To restore, restore template permalinks, allowlist entries, navigation
and sitemap, then remove the server block.
Verification: build plus public-link, sitemap, output-absence and source-retention
checks. The live server block has not been applied or tested by this task.


## Discovery and shared structured data

`site-config/published-pages.json` is the explicit Eleventy HTML publishing list.
The build also copies generated `sitemap.xml` and `robots.txt`. Add future public
outputs to this inventory; do not reintroduce application or cover-letter routes.
`site-config/sitemap-extra-pages.json` retains previously listed static open-source
comparison pages that are not yet generated by Eleventy.
`site-src/sitemap.njk` uses `_data/discoveryPages.js` to generate canonical routes
and reciprocal English/Spanish alternatives where both pages exist. No artificial
last-modified dates are emitted. Applications and cover letters are excluded.
`site-src/robots.njk` permits general crawling and disallows both excluded sections
in both languages; this is crawler guidance, not the owner's pending server block.
`site-src/_data/site.js` holds shared identity, contact, language and exclusion
facts. `_includes/structured-data.njk` and `lib/site-schema.js` emit one graph per
public Eleventy page, reusing page-specific metadata, breadcrumbs and collection
items with consistent Organization/WebSite identifiers. Existing questionnaire
behavior and answers are unaffected.


## Concise form help

All 20 migrated form landing templates include `_includes/form-help.njk`.
Edit English/Spanish answers in `content/form-help/en.json` and `es.json`.
`profiles.json` explicitly chooses PDF versus bookmarklet output and storage
wording for each form; `_data/formHelp.js` validates profiles and translations.
Titles and edition dates come from the existing form registry and locale data.
DS-160 describes its bookmarklet, manual official-site steps, and Security's
Submit-based saving. G-1450/G-1650 storage wording includes entered payment data.
Other PDF tools explain local storage, English official output, untranslated
user answers, and self-submission. No blanket free/Plus or legal claims are added.
Answers are visible HTML, without an extra FAQ schema or questionnaire changes.
Verification: one build and focused checks of all 40 landing outputs, including
answer counts, localized privacy links, edition labels and behavior distinctions.


## llms.txt

`site-src/llms.njk` generates the root `llms.txt`. `_data/llmsForms.js` derives
its form links from the registry, explicit help profiles and published inventory.
Shared identity and repository URLs come from `_data/site.js`. It describes PDF
versus DS-160 bookmarklet behavior, local storage, language support, and links to
the privacy policy and English/Spanish catalogs. Applications and cover letters
are excluded. This is an optional discovery guide, not an access control or a
promise of search visibility. Edit the template/data, not generated `llms.txt`.
Verification: build plus link, form coverage, exclusion and output parity checks.


## Interactive demo

`demo.njk` and `_data/demoLocales.js` generate `/demo/` and `/es/demo/` from
`_includes/demo.njk` and `content/demo/en.json` / `es.json`. Shared chrome,
structured data, publishing inventory and sitemap include both locales.
The tour, controls, validation messages and PDF action are localized. Field IDs,
`demo` / `demoValid` keys, sample values, `demo/field-map.js` and the English
`demo/g1145_acro.pdf` remain shared. Submission/PDF generation flush pending
input saves; existing automatic sample-data tour behavior is retained. Removed
navigation to nonexistent address steps/Automate. Demo links follow the locale.
Verification: build and focused field, storage, asset, PDF-path, language-control
and inline JavaScript syntax checks; no broad browser suite.


## Open-source alternatives index

`open.njk` and `_data/openLocales.js` generate `/open/` and `/es/open/` using
`_includes/open.njk` and `content/open/en.json` / `es.json`. The existing layout,
shared `open/open.css`, section anchors, comparison checklist and FAQs remain.
`content/open/structure.json` ties the 12 comparison links and FAQ schema to
localized visible text. Individual articles stay at their existing English URLs.
Shared navigation, form catalog and demo links follow the selected language.
Both indexes are in the publishing inventory and generated bilingual sitemap;
the English index is no longer duplicated in the extra static sitemap list.
Removed an obsolete FAQ sentence saying comparison articles were coming soon.
Verification: build and focused route, asset, language control, section retention,
comparison count and visible FAQ/schema parity checks; no broad browser suite.


## Open-source comparison pages

`open-pages.njk` and `_data/openPageLocales.js` generate bilingual comparisons
listed in `_data/openPages.js`. Docketwise is the first migrated article.
Its layout is `_includes/open-fillvisa-an-open-source-docketwise-alternative.njk`;
copy and FAQ references are under `content/open-pages/` in the matching folder.
The existing layout, tables, source links and October 29, 2026 review date are
preserved. This migration translates the comparison rather than rechecking prices.
Shared chrome, metadata, FAQ schema and the sitemap support both languages.
The Spanish directory links to the Spanish Docketwise article; other comparisons
remain on their English routes until migrated.
Verification: build and focused link, asset, anchor, section/table retention,
review-date, FAQ/schema parity and language-navigation checks.


## Clio comparison
The Clio comparison uses the same open-pages.njk entry point and shared
chrome/schema as Docketwise. Layout is in the matching _includes/open-...njk;
English/Spanish copy and FAQ references are in content/open-pages/ under the
Clio slug. Its original source links, tables, and October 29, 2026 review date
are retained; this migration does not independently reverify comparison claims.
The Spanish directory and sitemap point to its Spanish version. Focused checks
cover both outputs, links/assets, anchors, section/table retention, language
controls and FAQ/schema parity.


## LollyLaw comparison
The LollyLaw comparison uses the existing open-pages.njk workflow, shared chrome
and schema. Its layout and English/Spanish dictionaries follow the same
open-pages slug convention as Docketwise and Clio. The original tables, source
links and October 29, 2026 review date remain unchanged; this migration does not
reverify pricing or product claims. Spanish directory links and the generated
sitemap include the new Spanish route. Verification: build and focused checks
of both pages, local links/assets, anchors, retained sections/tables, language
controls, source references and matching visible FAQ/schema text.


## eimmigration comparison
The eimmigration comparison uses the existing open-pages.njk workflow, shared
chrome and schema. Its layout and dictionaries follow the open-pages slug
convention. Original pricing, tables, sources and October 29, 2026 review date
are retained; comparison claims were translated, not independently reverified.
The Spanish directory and generated sitemap include its Spanish route.
Verification: build and focused checks of both outputs, links/assets, anchors,
section/table retention, language controls, sources and visible FAQ/schema parity.


## INSZoom comparison
The INSZoom comparison uses the existing open-pages.njk workflow and shared
chrome/schema. Its layout and dictionaries follow the open-pages slug convention.
Original tables, pricing caveats, sources and October 29, 2026 review date are
retained; comparison claims were translated, not independently reverified.
The Spanish directory and generated sitemap include its Spanish route.
Verification: build and focused checks of both outputs, links/assets, anchors,
section/table retention, language controls, sources and visible FAQ/schema parity.


## Filevine comparison
The Filevine comparison uses the existing open-pages.njk workflow and shared
chrome/schema. Its layout and dictionaries follow the open-pages slug convention.
Original tables, pricing caveats, sources and October 29, 2026 review date are
retained; comparison claims were translated, not independently reverified.
The Spanish directory and generated sitemap include its Spanish route.
Verification: build and focused checks of both outputs, links/assets, anchors,
section/table retention, language controls, sources and visible FAQ/schema parity.


### Prima Facie comparison migration

The Prima Facie comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-prima-facie-alternative. Both routes are published, with localized directory links and shared metadata/FAQ schema. Existing comparison details, external sources, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, tables, and FAQ/schema consistency.


### SimpleCitizen comparison migration

The SimpleCitizen comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-simplecitizen-alternative. Both routes are published with localized directory links and shared metadata/FAQ schema. Existing content, sources, pricing caveats, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, content preservation, and FAQ/schema consistency.


### CitizenPath comparison migration

The CitizenPath comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-citizenpath-alternative. Both routes are published with localized directory links and shared metadata/FAQ schema. Existing content, sources, pricing and guarantee caveats, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, content preservation, and FAQ/schema consistency.


### GreenCardHero comparison migration

The GreenCardHero comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-greencardhero-alternative. Both routes are published with localized directory links and shared metadata/FAQ schema. Existing content, sources, pricing caveats, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, content preservation, and FAQ/schema consistency.


### Atlys comparison migration

The Atlys comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-atlys-alternative. Both routes are published with localized directory links and shared metadata/FAQ schema. Existing content, sources, service and refund caveats, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, content preservation, and FAQ/schema consistency.


### ds160.io comparison migration

The ds160.io comparison uses open-pages.njk with shared navbar/footer and English/Spanish dictionaries in content/open-pages/fillvisa-an-open-source-ds160-io-alternative. Both routes are published with localized directory links and shared metadata/FAQ schema. Existing content, sources, pricing and CEAC workflow caveats, and the October 29, 2026 review date are preserved; claims were not independently reverified during migration. Validation: Eleventy build and focused checks of both outputs, navigation, local links, content preservation, and FAQ/schema consistency.
