/* eslint-disable */
/* global WebImporter */

import heroPromoBoxParser from './parsers/hero-promo-box.js';
import cardsContactParser from './parsers/cards-contact.js';
import columnsBannerParser from './parsers/columns-banner.js';
import tabsIconCardsParser from './parsers/tabs-icon-cards.js';
import cardsHighlightParser from './parsers/cards-highlight.js';
import accordionFaqParser from './parsers/accordion-faq.js';
import cardsIconParser from './parsers/cards-icon.js';
import columnsInfoParser from './parsers/columns-info.js';
import cleanupTransformer from './transformers/engie-cleanup.js';
import sectionsTransformer from './transformers/engie-sections.js';

const PAGE_TEMPLATE = {
  "name": "home",
  "urls": [
    "https://particuliers.engie.fr/"
  ],
  "representativeUrl": "https://particuliers.engie.fr/",
  "description": "ENGIE particuliers home page: photo hero with promo box, contact options, award banner, offer tabs, highlights, FAQ, advantages, info notices and legal mentions",
  "urlPattern": "/",
  "blocks": [
    {
      "name": "hero-promo-box",
      "instances": [
        ".c-headerHomepage"
      ]
    },
    {
      "name": "cards-contact",
      "instances": [
        "ul.c-contact5Entry__content"
      ]
    },
    {
      "name": "columns-banner",
      "instances": [
        ".c-eventBanner3"
      ]
    },
    {
      "name": "tabs-icon-cards",
      "instances": [
        "section.c-tabsOptionsServices"
      ]
    },
    {
      "name": "cards-highlight",
      "instances": [
        ".c-quickAccess2__cards"
      ]
    },
    {
      "name": "accordion-faq",
      "instances": [
        ".c-accordion2__main"
      ]
    },
    {
      "name": "cards-icon",
      "instances": [
        ".c-reinsurance"
      ]
    },
    {
      "name": "columns-info",
      "instances": [
        ".c-column"
      ]
    }
  ],
  "sections": [
    {
      "id": "rc3",
      "name": "Hero",
      "selector": [
        "#siteContent > div.headerHP",
        "div.headerHP.section"
      ],
      "style": null,
      "blocks": [
        "hero-promo-box"
      ],
      "defaultContent": []
    },
    {
      "id": "rc5",
      "name": "Three ways to join",
      "selector": [
        "#siteContent > div.contact_container",
        "div.contact_container.section"
      ],
      "style": "centered",
      "blocks": [
        "cards-contact"
      ],
      "defaultContent": [
        "p.c-contact5Entry__title"
      ]
    },
    {
      "id": "rc7",
      "name": "Customer service award banner",
      "selector": [
        "#siteContent > div.eventBanner3Promo",
        "div.eventBanner3Promo.section"
      ],
      "style": "blue-gradient",
      "blocks": [
        "columns-banner"
      ],
      "defaultContent": []
    },
    {
      "id": "rc9",
      "name": "Explore offers tabs",
      "selector": [
        "#siteContent > div.tabsOptionsServices",
        "div.tabsOptionsServices.section"
      ],
      "style": null,
      "blocks": [
        "tabs-icon-cards"
      ],
      "defaultContent": [
        "h2.c-tabsOptionsServices__title"
      ]
    },
    {
      "id": "rc11",
      "name": "Do not miss",
      "selector": [
        "#siteContent > div.flipPanel2",
        "div.flipPanel2.section"
      ],
      "style": "dark-blue",
      "blocks": [
        "cards-highlight"
      ],
      "defaultContent": [
        "h2.c-quickAccess2__title"
      ]
    },
    {
      "id": "rc13",
      "name": "FAQ",
      "selector": [
        "#siteContent > div.accordion",
        "div.accordion.section"
      ],
      "style": null,
      "blocks": [
        "accordion-faq"
      ],
      "defaultContent": [
        "h2.c-accordion2__title"
      ]
    },
    {
      "id": "rc14",
      "name": "Advantages",
      "selector": [
        "#siteContent > div.advantagesv2",
        "div.advantagesv2.section"
      ],
      "style": null,
      "blocks": [
        "cards-icon"
      ],
      "defaultContent": []
    },
    {
      "id": "rc16",
      "name": "Info notices",
      "selector": [
        "#siteContent > div.columnsControl",
        "div.columnsControl.section"
      ],
      "style": null,
      "blocks": [
        "columns-info"
      ],
      "defaultContent": []
    },
    {
      "id": "rc18",
      "name": "Legal notices",
      "selector": [
        "#siteContent > div.legalNotice3",
        "div.legalNotice3.section"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".c-legalMention3"
      ]
    }
  ]
};

const parsers = {
  'hero-promo-box': heroPromoBoxParser,
  'cards-contact': cardsContactParser,
  'columns-banner': columnsBannerParser,
  'tabs-icon-cards': tabsIconCardsParser,
  'cards-highlight': cardsHighlightParser,
  'accordion-faq': accordionFaqParser,
  'cards-icon': cardsIconParser,
  'columns-info': columnsInfoParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections (engie-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, ...lateTransformers, ...correctionTransformers];
const earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
// Catalog selectors (pageInstances, pageCleanup) count the <script> and <hr> elements the importer
// removes before transform, so a catalog template finds its targets in preprocess.
const CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));

function executeTransformers(hookName, element, payload, list = transformers) {
  const enhancedPayload = { ...payload, template: payload.params?.targets?.template || PAGE_TEMPLATE };
  list.forEach((fn) => {
    try { fn(hookName, element, enhancedPayload); }
    catch (e) { console.error(`Transformer failed at ${hookName}:`, e); }
  });
}

function findBlocksOnPage(document, template, url) {
  const pageBlocks = [];
  const pageKey = (u) => {
    try { const { origin, pathname } = new URL(u); return `${origin}${pathname.replace(/\/$/, '')}`; }
    catch { return u; }
  };
  const key = pageKey(url);
  const claim = (blockDef, selector) => {
    let matches = [];
    try { matches = document.querySelectorAll(selector); } catch { return; }
    matches.forEach((element) => {
      if (pageBlocks.some((b) => b.element === element || b.element.contains(element) || element.contains(b.element))) return;
      pageBlocks.push({ name: blockDef.name, selector, element });
    });
  };
  template.blocks.forEach((blockDef) => {
    const entry = Object.entries(blockDef.pageInstances || {}).find(([u]) => pageKey(u) === key);
    (entry ? entry[1] : []).forEach((selector) => claim(blockDef, selector));
  });
  template.blocks.forEach((blockDef) => (blockDef.instances || []).forEach((selector) => claim(blockDef, selector)));
  return pageBlocks;
}

// Runs the early transformers, then marks each block and section target with an attribute: the
// importer re-creates the body before transform, so only attributes survive, not element references.
function markPageTargets(payload) {
  const { document, params } = payload;
  executeTransformers('beforeTransform', document.body, payload, earlyTransformers);
  const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
    element.setAttribute('data-excat-block', String(i));
    return { name, selector };
  });
  const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
    const target = (section.selector || []).map((s) => { try { return document.querySelector(s); } catch { return null; } }).find(Boolean);
    if (!target) return section;
    target.setAttribute('data-excat-section', String(i));
    return { ...section, selector: [`[data-excat-section="${i}"]`] };
  });
  params.targets = { blocks, template: { ...PAGE_TEMPLATE, sections } };
}

export default {
  preprocess: (payload) => {
    if (CATALOG) markPageTargets(payload);
  },
  transform: (payload) => {
    const { document, url, params } = payload;
    const main = document.body;
    params.fragments = [];

    if (!params.targets) markPageTargets(payload);
    const pageBlocks = params.targets.blocks
      .map((block, i) => ({ ...block, element: document.querySelector(`[data-excat-block="${i}"]`) }))
      .filter((block) => block.element);
    executeTransformers('beforeTransform', main, { ...payload, pageBlocks }, lateTransformers);

    pageBlocks.forEach((block) => {
      if (!main.contains(block.element)) return;
      const parser = parsers[block.name];
      if (!parser) return;
      try { parser(block.element, { document, url, params }); }
      catch (e) { console.error(`Failed to parse ${block.name} (${block.selector}):`, e); }
    });

    executeTransformers('afterTransform', main, payload);

    main.appendChild(document.createElement('hr'));
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    // A fragment's nodes left `main` before afterTransform: finalize it the same way, without the
    // page-only section breaks and metadata.
    params.fragments.forEach(({ element }) => {
      executeTransformers('afterTransform', element, payload, earlyTransformers);
      WebImporter.rules.transformBackgroundImages(element, document);
      WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
    });

    const rawPath = new URL(params.originalURL).pathname
      .replace(/\/$/, '')
      .replace(/\.html?$/, '');
    const path = WebImporter.FileUtils.sanitizePath(rawPath === '' ? '/index' : rawPath);

    return [{
      element: main,
      path,
      report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) },
    }, ...params.fragments];
  },
};
