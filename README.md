<a href="https://fillvisa.com/" target="_blank" rel="noopener">
  <picture>
    <source media="(prefers-color-scheme: dark)" alt="Fillvisa" srcset="https://github.com/athos2113/fillvisa-os/blob/main/assets/fillvisa_banner.png" />
    <img alt="Fillvisa" src="https://github.com/athos2113/fillvisa-os/blob/main/assets/fillvisa_banner.png" />
  </picture>
</a>

<h4 align="center">
  <a href="https://fillvisa.com/demo">Live Demo</a> |
  <a href="https://github.com/athos2113/fillvisa-os/releases">Download Latest Release</a> |
  <a href="https://fillvisa.com">Fillvisa Hosted</a> |
  <a href="https://blog.fillvisa.com/blog">Blog</a> |
  <a href="https://changelog.fillvisa.com/">Changelog</a> |
  <a href="https://plus.fillvisa.com">Fillvisa Plus</a>
</h4>

<div align="center">
  <h2>
    An open-source platform for U.S. immigration forms. </br>
    Transparent, browser-based, and privacy-first. </br>
    <br />
  </h2>
</div>

<br />
<p align="center">
  <a href="https://github.com/athos2113/fillvisa-os/blob/master/LICENSE">
    <img alt="Fillvisa OS is released under the AGPL license." src="https://img.shields.io/badge/License-AGPL_v3-blue.svg"  /></a>
</p>

<div align="center">
  <figure>
    <a href="https://fillvisa.com" target="_blank" rel="noopener">
      <img src="https://github.com/athos2113/fillvisa-os/blob/main/assets/product_info.png" alt="Product showcase" />
    </a>
    <figcaption>
      <p align="center">
        Prepare supported USCIS and U.S. immigration forms in English or Spanish, save your progress in your browser, and download completed PDFs for review.
      </p>
    </figcaption>
  </figure>
</div>

## Immigration forms in your language

Fillvisa OS makes supported USCIS and U.S. immigration forms available through English and Spanish interfaces. Browse forms, read guidance, and complete your preparation in either language, with shared navigation and language menus that take you to the equivalent page.

- **English and Spanish:** Localized form pages, instructions, validation messages, and PDF feedback.
- **Switch languages as you work:** Continue with the same saved answers in the same browser.
- **Prepare locally:** Your form answers stay in your browser, with no account required for the open-source core.
- **Review official outputs:** Supported USCIS workflows generate completed PDFs. The official forms remain in English; switching the interface language does not translate your entered answers.
- **DS-160 support:** Prepare your answers and use the bookmarklet to help transfer them to the official CEAC website.

English pages retain their existing URLs. Spanish pages are available under `/es/`.

## Features

- Free & open-source.
- Multilingual USCIS and U.S. immigration form workflows in English and Spanish.
- DS-160 support for nonimmigrant visa applications.
- DS-160 bookmarklet that helps autofill the official CEAC website.
- Family-based immigration form workflows.
- USCIS official PDF output for supported PDF-based forms.
- Ready-to-review completed PDFs.
- Self-hostable static frontend.
- No backend required for the open-source core.
- Localized form-specific validation and guidance.
- Public source code for transparency and auditability.
- Forkable and customizable for community use.
- AGPL-licensed open-source core.


## Supported forms include:

Available now:

- AR-11: Aliens Change of Address Card.
- DS-160: Online Nonimmigrant Visa Application.
- G-1145: E-Notification of Application/Petition Acceptance.
- G-1450: Authorization for Credit Card Transactions
- G-1650: Authorization for ACH Transactions
- G-28: Notice of Entry of Appearance
- I-129: Petition for a Nonimmigrant Worker
- I-129F: K-1 Visa Petition Package
- I-130: Immigrant Visa Petition Package
- I-130A: Supplemental Information for Spouse Beneficiary
- I-140: Immigrant Petition for Alien Workers
- I-485: Adjustment of Status Package.
- I-539: Application to Extend/Change Nonimmigrant Status
- I-751: Removal of Conditions Petition Package.
- I-765: Employment Authorization Package.
- I-864: Immigrant Affidavit of Support Package.
- I-90: Green Card Renewal/Replacement Package.
- I-907: Request for Premium Processing Service
- I-912: Request for Fee Waiver
- N-400: Naturalization Package.


Coming soon:

- ETA-9089: Application for Permanent Employment Certification
- ETA-9141: Application for Prevailing Wage Determination
- I-131: Travel Document Package.
- I-131A: Carrier Documentation Package.
- I-134: Non-immigrant Support Package.
- I-821D: DACA Application Package.
- I-864A: Contract Between Sponsor and Household Member.
- N-565: Citizenship Document Replacement Package.
- N-600: Citizenship Certificate Package.

## Fillvisa.com

The app hosted at [fillvisa.com](https://fillvisa.com) is the official hosted version of Fillvisa OS. It provides a simple browser-based way to complete supported U.S. immigration forms and download ready-to-review official PDF outputs.

The hosted app features:

- Browser-based form workflows.
- Local-first support for free forms, with progress saved in the browser.
- Single-player mode only.
- DS-160 support for nonimmigrant visa applications.
- DS-160 bookmarklet to help autofill the official CEAC website.
- Family-based immigration form workflows.
- USCIS official PDF output for supported PDF-based forms.
- No offline mode in the open-source version.
- No account required for supported free forms.
- Fillvisa Plus upgrade path for cloud sync, collaborators, and additional workflows.

## Quick start

**Note:** Fillvisa OS is not an npm package. It is a frontend-only static project. All required HTML, CSS, JavaScript, assets, and local libraries are included in the release ZIP.


Download the latest release from GitHub:

```bash
https://github.com/athos2113/fillvisa-os/releases


Then:
1. Download the latest Fillvisa OS ZIP release.
2. Unzip the file.
3. Open index.html in your browser.

No backend or Node.js runtime is required to use a generated release. Editing the shared page sources requires the build commands below.
If your browser blocks a feature when opening files directly, serve the folder with any static web server or use the hosted version at fillvisa.com.
```


## Contributing

Fillvisa OS is open source, but we are not accepting pull requests right now.

- Found a bug or have a suggestion? [Report it here](https://tally.so/r/q45je8).
- Post on [r/fillvisa](https://www.reddit.com/r/fillvisa/).
- Email me at [junaid@fillvisa.com](mailto:junaid@fillvisa.com).

## For founders, developers, and nonprofits

You can self-host Fillvisa OS, adapt its multilingual USCIS and immigration form experience for your community, and build services with it under the AGPL license. Shared templates and language dictionaries make it easier to maintain English and Spanish content and contribute additional translations.

This can be useful for:

- Founders exploring immigration-tech products.
- Developers building custom form workflows or integrations.
- Nonprofits, clinics, and community organizations supporting English- and Spanish-speaking applicants.
- Attorneys and legal teams that want a private, self-hosted tool.

If you are interested in building with Fillvisa OS, learning more, or talking directly with the founder, you can [share your contact details here](https://tally.so/r/Y5l4B5).

## Sponsors & support

- Found Fillvisa useful? [Leave a review](https://www.trustpilot.com/evaluate/fillvisa.com).
- Want to support the project? [Buy me a coffee](https://dodo.pe/z466okphgg).



## Third-party trademarks and assets

The SimpleCitizen name, logo, and images included in this repository, including the [SimpleCitizen screenshot](assets/images/landings/sass-v3/simplecitizen.png), are excluded from this project's AGPL license. They remain the property of their respective owners. Their inclusion does not grant permission to reuse those trademarks or copyrighted materials.

## Custom services and commercial licensing

Need help deploying, customizing, or integrating Fillvisa OS?

We may be able to help with custom software development, private deployments, workflow automation, integrations, or commercial licensing for organizations that need terms beyond the AGPL.

If you are interested, [share your details here](https://tally.so/r/q45je8) or email [junaid@fillvisa.com](mailto:junaid@fillvisa.com).


## English and Spanish publishing (Eleventy)

Install build dependencies with `npm ci`. Run `npm run build` to publish once,
or `npm run dev` to watch source changes while serving this project with MAMP.
Node.js is only needed during development; releases remain static sites.

- `site-src/`: Nunjucks entry points, shared navbar/footer and page templates,
  English/Spanish dictionaries, metadata, structured data, and form-help content.
- `form/*/locales/`: existing runtime translations plus generated-page metadata.
- `site-config/published-pages.json`: explicit public HTML output allowlist.
- `site-config/build-overwrites.json`: migration preflight list of existing HTML
  files replaced by the first build (212 files).
- `eleventy.config.cjs`: generates into `_site/`, then copies only registered HTML
  and `sitemap.xml`, `robots.txt`, `llms.txt` into the existing public folders.

Edit sources rather than generated HTML. English URLs stay unchanged; equivalent
Spanish pages live under `/es/`. Navbar and footer dropdowns link equivalent pages.
`_site/` is intermediate output, **not a complete deployment directory**. Deploy
public HTML and discovery files with the existing assets, scripts, locales, fonts,
and PDFs. The build does not delete unrelated files.
