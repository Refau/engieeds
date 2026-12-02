/* eslint-disable */
var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-souscription.js
  var import_souscription_exports = {};
  __export(import_souscription_exports, {
    default: () => import_souscription_default
  });

  // tools/importer/parsers/souscription.js
  function picture(document, img) {
    if (!img || !img.getAttribute("src")) return null;
    const pic = document.createElement("picture");
    const out = document.createElement("img");
    out.src = img.getAttribute("src");
    out.alt = img.getAttribute("alt") || "";
    pic.append(out);
    return pic;
  }
  function parse(element, { document }) {
    const cells = [];
    const text = (sel) => {
      const el = element.querySelector(sel);
      return el ? el.textContent.replace(/\s+/g, " ").trim() : "";
    };
    const title = text(".k-projectBox__title");
    if (title) cells.push(["Titre", title]);
    const hook = text(".k-projet__title");
    if (hook) {
      const h2 = document.createElement("h2");
      h2.textContent = hook;
      cells.push(["Accroche", h2]);
    }
    const bg = picture(document, element.querySelector(".k-projet__bgImg"));
    if (bg) cells.push(["Image", bg]);
    const promoLabel = element.querySelector(".k-promoInput .k-input__label");
    if (promoLabel) {
      const label = document.createElement("p");
      label.innerHTML = promoLabel.innerHTML.trim();
      const gift = picture(document, element.querySelector(".k-promoInput__img"));
      const cell = [];
      if (gift) cell.push(gift);
      cell.push(label);
      cells.push(["Parrainage", cell]);
    }
    const cta = text(".k-projectBox__cta");
    if (cta) cells.push(["Bouton", cta]);
    const block = WebImporter.Blocks.createBlock(document, { name: "souscription", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/engie-cleanup.js
  function removeAll(root, selectors) {
    selectors.forEach((sel) => {
      root.querySelectorAll(sel).forEach((el) => el.remove());
    });
  }
  function transform(hookName, element, payload) {
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      removeAll(element, [
        "div.c-oldBrowsersBanner",
        "#tc-privacy-wrapper",
        "#privacy-overlay",
        "#surveyContent",
        ".mopinion-survey-content",
        ".mopinion-survey-mask",
        ".c-modal",
        ".c-tooltipBubble",
        "a.c-backToTop"
      ]);
      const backToTop = element.querySelector("#backToTop");
      if (backToTop) {
        [...backToTop.children].forEach((child) => {
          if (child.tagName === "DIV" && (child.querySelector(".headerV5, .c-seoLinks") || child.matches(".headerV5"))) {
            child.remove();
          }
        });
      }
      removeAll(element, [".headerV5", ".c-seoLinks", "#siteFooter"]);
      element.querySelectorAll(".c-stickyBanner").forEach((banner) => {
        const siteContent = element.querySelector("#siteContent");
        let wrapper = banner;
        while (wrapper.parentElement && wrapper.parentElement !== siteContent) {
          wrapper = wrapper.parentElement;
        }
        if (wrapper.parentElement === siteContent && !wrapper.classList.contains("section")) {
          wrapper.remove();
        } else {
          banner.remove();
        }
      });
      removeAll(element, [".c-stickyContact"]);
      removeAll(element, ["#siteContent > div.separator.section", ".c-spacer"]);
      element.querySelectorAll("p.c-contact5Entry__title").forEach((p) => {
        const h2 = document.createElement("h2");
        h2.innerHTML = p.innerHTML;
        p.replaceWith(h2);
      });
      element.querySelectorAll("section.c-tabsOptionsServices").forEach((block) => {
        const h2 = block.querySelector("h2.c-tabsOptionsServices__title");
        if (h2) block.before(h2);
      });
      removeAll(element, ["link", "script", "noscript", "style", "iframe"]);
    }
    if (hookName === "afterTransform") {
      removeAll(element, ["link", "script", "noscript", "style", "iframe", "object", "embed"]);
      element.querySelectorAll('a[href*="execute-api"]').forEach((a) => {
        if (!a.textContent.trim()) a.remove();
      });
      element.querySelectorAll("img").forEach((img) => {
        if (img.getAttribute("width") === "1" && img.getAttribute("height") === "1") img.remove();
      });
      element.querySelectorAll("[data-dimelo], [data-e-interchange-settings], [onclick], [data-tracking]").forEach((el) => {
        ["data-dimelo", "data-e-interchange-settings", "onclick", "data-tracking"].forEach((a) => el.removeAttribute(a));
      });
    }
  }

  // tools/importer/transformers/engie-souscription.js
  function transform2(hookName, element, payload) {
    if (hookName !== "beforeTransform") return;
    const document = element.ownerDocument || payload.document;
    const app = element.querySelector(".k-tel4");
    if (!app) return;
    const promo = app.querySelector(".k-promoBox");
    const projet = app.querySelector(".k-projet");
    const legal = app.querySelector(".k-legalMention");
    let promoOut = null;
    if (promo) {
      promoOut = document.createElement("div");
      promoOut.className = "k-promoBox";
      const badge = promo.querySelector(".k-promoBox__header p");
      const hook = promo.querySelector(".k-promoBox__hook");
      const text = promo.querySelector(".k-promoBox__text p");
      if (badge) {
        const p2 = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = badge.textContent.trim();
        p2.append(strong);
        promoOut.append(p2);
      }
      const p = document.createElement("p");
      if (hook) {
        const strong = document.createElement("strong");
        strong.textContent = hook.textContent.trim();
        p.append(strong, " ");
      }
      if (text) p.insertAdjacentHTML("beforeend", text.innerHTML.trim());
      promoOut.append(p);
    }
    let legalOut = null;
    if (legal) {
      legalOut = document.createElement("div");
      legalOut.className = "k-legalMention";
      const title = legal.querySelector('[class*="btnText"]');
      if (title) {
        const h2 = document.createElement("h2");
        h2.textContent = title.textContent.trim();
        legalOut.append(h2);
      }
      const content = legal.querySelector(".c-wysiwyg");
      if (content) {
        content.querySelectorAll("li").forEach((li) => {
          if (!li.textContent.trim()) li.remove();
        });
        [...content.children].forEach((child) => {
          if (!child.textContent.trim() && !child.querySelector("img")) return;
          legalOut.append(child);
        });
      }
    }
    const site = element.querySelector("#siteContent") || element.querySelector("main") || element;
    site.textContent = "";
    [promoOut, projet, legalOut].filter(Boolean).forEach((el) => site.append(el));
    if (site !== element) element.replaceChildren(site);
    site.querySelectorAll('img[src*="bat.bing.com"], img[width="1"], img[height="1"]').forEach((img) => (img.closest("p") || img).remove());
  }

  // tools/importer/transformers/engie-sections.js
  var MARKER = "data-excat-section-id";
  function findSection(root, section) {
    const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
    for (let i = 0; i < selectors.length; i += 1) {
      const el = selectors[i] && root.querySelector(selectors[i]);
      if (el) return el;
    }
    return null;
  }
  function transform3(hookName, element, payload) {
    const template = payload && payload.template;
    const sections = template && template.sections || [];
    if (sections.length < 2) return;
    const document = element.ownerDocument || payload.document;
    if (hookName === "beforeTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const el = findSection(element, section);
        if (el && (i > 0 || section.style)) {
          const hr = document.createElement("hr");
          if (section.style) hr.setAttribute(MARKER, section.id);
          el.before(hr);
        }
      }
    }
    if (hookName === "afterTransform") {
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const section = sections[i];
        const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
        if (section.style) {
          const sectionMetadata = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          if (marker) {
            let next = marker.nextElementSibling;
            while (next && next.tagName !== "HR") next = next.nextElementSibling;
            if (next) next.before(sectionMetadata);
            else marker.parentElement.append(sectionMetadata);
          } else {
            const el = findSection(element, section);
            if (el) el.after(sectionMetadata);
          }
        }
        if (marker) {
          if (i === 0) marker.remove();
          else marker.removeAttribute(MARKER);
        }
      }
    }
  }

  // tools/importer/import-souscription.js
  var PAGE_TEMPLATE = {
    "name": "souscription",
    "urls": [
      "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html"
    ],
    "representativeUrl": "https://particuliers.engie.fr/souscription/souscription-tel4-contrat/projet.html",
    "description": "ENGIE subscription funnel (tel4): promo box, single-page subscription app (souscription block), legal mentions",
    "urlPattern": "/souscription/souscription-tel4-contrat/*",
    "blocks": [
      {
        "name": "souscription",
        "instances": [
          ".k-projet"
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
  var parsers = {
    "souscription": parse
  };
  var sectionTransformers = [transform3];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, transform2, ...lateTransformers, ...correctionTransformers];
  var earlyTransformers = transformers.filter((fn) => !lateTransformers.includes(fn));
  var CATALOG = Boolean(PAGE_TEMPLATE.pageCleanup || PAGE_TEMPLATE.blocks.some((b) => b.pageInstances));
  function executeTransformers(hookName, element, payload, list = transformers) {
    var _a, _b;
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), { template: ((_b = (_a = payload.params) == null ? void 0 : _a.targets) == null ? void 0 : _b.template) || PAGE_TEMPLATE });
    list.forEach((fn) => {
      try {
        fn(hookName, element, enhancedPayload);
      } catch (e) {
        console.error(`Transformer failed at ${hookName}:`, e);
      }
    });
  }
  function findBlocksOnPage(document, template, url) {
    const pageBlocks = [];
    const pageKey = (u) => {
      try {
        const { origin, pathname } = new URL(u);
        return `${origin}${pathname.replace(/\/$/, "")}`;
      } catch (e) {
        return u;
      }
    };
    const key = pageKey(url);
    const claim = (blockDef, selector) => {
      let matches = [];
      try {
        matches = document.querySelectorAll(selector);
      } catch (e) {
        return;
      }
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
  function markPageTargets(payload) {
    const { document, params } = payload;
    executeTransformers("beforeTransform", document.body, payload, earlyTransformers);
    const blocks = findBlocksOnPage(document, PAGE_TEMPLATE, params.originalURL).map(({ name, selector, element }, i) => {
      element.setAttribute("data-excat-block", String(i));
      return { name, selector };
    });
    const sections = (PAGE_TEMPLATE.sections || []).map((section, i) => {
      const target = (section.selector || []).map((s) => {
        try {
          return document.querySelector(s);
        } catch (e) {
          return null;
        }
      }).find(Boolean);
      if (!target) return section;
      target.setAttribute("data-excat-section", String(i));
      return __spreadProps(__spreadValues({}, section), { selector: [`[data-excat-section="${i}"]`] });
    });
    params.targets = { blocks, template: __spreadProps(__spreadValues({}, PAGE_TEMPLATE), { sections }) };
  }
  var import_souscription_default = {
    preprocess: (payload) => {
      if (CATALOG) markPageTargets(payload);
    },
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      params.fragments = [];
      if (!params.targets) markPageTargets(payload);
      const pageBlocks = params.targets.blocks.map((block, i) => __spreadProps(__spreadValues({}, block), { element: document.querySelector(`[data-excat-block="${i}"]`) })).filter((block) => block.element);
      executeTransformers("beforeTransform", main, __spreadProps(__spreadValues({}, payload), { pageBlocks }), lateTransformers);
      pageBlocks.forEach((block) => {
        if (!main.contains(block.element)) return;
        const parser = parsers[block.name];
        if (!parser) return;
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      });
      executeTransformers("afterTransform", main, payload);
      main.appendChild(document.createElement("hr"));
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      params.fragments.forEach(({ element }) => {
        executeTransformers("afterTransform", element, payload, earlyTransformers);
        WebImporter.rules.transformBackgroundImages(element, document);
        WebImporter.rules.adjustImageUrls(element, url, params.originalURL);
      });
      const rawPath = new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html?$/, "");
      const path = WebImporter.FileUtils.sanitizePath(rawPath === "" ? "/index" : rawPath);
      return [{
        element: main,
        path,
        report: { title: document.title, template: PAGE_TEMPLATE.name, blocks: pageBlocks.map((b) => b.name) }
      }, ...params.fragments];
    }
  };
  return __toCommonJS(import_souscription_exports);
})();
