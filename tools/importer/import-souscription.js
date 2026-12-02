/* eslint-disable */
/* global WebImporter */

import souscriptionParser from './parsers/souscription.js';
import souscriptionOffresParser from './parsers/souscription-offres.js';
import souscriptionOptionsParser from './parsers/souscription-options.js';
import souscriptionReassuranceParser from './parsers/souscription-reassurance.js';
import cleanupTransformer from './transformers/engie-cleanup.js';
import souscriptionTransformer from './transformers/engie-souscription.js';
import sectionsTransformer from './transformers/engie-sections.js';

const PAGE_TEMPLATE = {
  "name": "souscription",
  "urls": [
    "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html"
  ],
  "representativeUrl": "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html",
  "description": "ENGIE subscription funnel (tel4) as a single-page app: promo box, souscription block (step 1), one section per step/panel, legal mentions",
  "urlPattern": "/souscription/souscription-tel4-contrat/*",
  "blocks": [
    {
      "name": "souscription",
      "instances": [
        ".k-projet"
      ]
    },
    {
      "name": "souscription-offres",
      "instances": [
        ".k-sous-offres"
      ]
    },
    {
      "name": "souscription-options",
      "instances": [
        ".k-sous-options"
      ]
    },
    {
      "name": "souscription-reassurance",
      "instances": [
        ".k-sous-reassurance"
      ]
    }
  ],
  "sections": [
    {
      "id": "rc1",
      "name": "Promo",
      "selector": [
        "#siteContent > .k-promoBox",
        ".k-promoBox"
      ],
      "style": "promo-banner",
      "blocks": [],
      "defaultContent": [
        ".k-promoBox"
      ]
    },
    {
      "id": "rc2",
      "name": "Funnel",
      "selector": [
        "#siteContent > .k-projet",
        ".k-projet"
      ],
      "style": null,
      "blocks": [
        "souscription"
      ],
      "defaultContent": []
    },
    {
      "id": "rc-step-0",
      "name": "Funnel step 0",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"0\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"0\"]"
      ]
    },
    {
      "id": "rc-step-1",
      "name": "Funnel step 1",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"1\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"1\"]"
      ]
    },
    {
      "id": "rc-step-2",
      "name": "Funnel step 2",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"2\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"2\"]"
      ]
    },
    {
      "id": "rc-step-3",
      "name": "Funnel step 3",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"3\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"3\"]"
      ]
    },
    {
      "id": "rc-step-4",
      "name": "Funnel step 4",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"4\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"4\"]"
      ]
    },
    {
      "id": "rc-step-5",
      "name": "Funnel step 5",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"5\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"5\"]"
      ]
    },
    {
      "id": "rc-step-6",
      "name": "Funnel step 6",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"6\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"6\"]"
      ]
    },
    {
      "id": "rc-step-7",
      "name": "Funnel step 7",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"7\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"7\"]"
      ]
    },
    {
      "id": "rc-step-8",
      "name": "Funnel step 8",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"8\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"8\"]"
      ]
    },
    {
      "id": "rc-step-9",
      "name": "Funnel step 9",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"9\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"9\"]"
      ]
    },
    {
      "id": "rc-step-10",
      "name": "Funnel step 10",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"10\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"10\"]"
      ]
    },
    {
      "id": "rc-step-11",
      "name": "Funnel step 11",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"11\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"11\"]"
      ]
    },
    {
      "id": "rc-step-12",
      "name": "Funnel step 12",
      "selector": [
        "#siteContent > .k-sous-step[data-key=\"12\"]"
      ],
      "style": null,
      "blocks": [],
      "defaultContent": [
        ".k-sous-step[data-key=\"12\"]"
      ]
    },
    {
      "id": "rc3",
      "name": "Legal mentions",
      "selector": [
        "#siteContent > .k-legalMention",
        ".k-legalMention"
      ],
      "style": "legal",
      "blocks": [],
      "defaultContent": [
        ".k-legalMention"
      ]
    }
  ]
};

const parsers = {
  'souscription': souscriptionParser,
  'souscription-offres': souscriptionOffresParser,
  'souscription-options': souscriptionOptionsParser,
  'souscription-reassurance': souscriptionReassuranceParser,
};
// Late transformers change the DOM (section <hr> markers, shared fragments), so their beforeTransform
// runs after block discovery.
const sectionTransformers = [sectionsTransformer];
const fragmentTransformers = [];
const lateTransformers = [...sectionTransformers, ...fragmentTransformers];
// Page corrections (engie-page-corrections.js, when it exists) run last.
const correctionTransformers = [];
const transformers = [cleanupTransformer, souscriptionTransformer, ...lateTransformers, ...correctionTransformers];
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
