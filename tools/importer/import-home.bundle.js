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

  // tools/importer/import-home.js
  var import_home_exports = {};
  __export(import_home_exports, {
    default: () => import_home_default
  });

  // tools/importer/parsers/hero-promo-box.js
  function isRealImage(img) {
    const src = img && (img.getAttribute("src") || "");
    return src && !src.startsWith("data:") && !src.startsWith("blob:");
  }
  function makePicture(document, img) {
    const picture = document.createElement("picture");
    const newImg = document.createElement("img");
    newImg.src = img.getAttribute("src");
    newImg.alt = img.getAttribute("alt") || "";
    picture.append(newImg);
    return picture;
  }
  function parse(element, { document }) {
    const cells = [];
    const bgImg = element.querySelector(".c-headerHomepage__imgWrapper img, .c-headerHomepage__picture img");
    if (bgImg && isRealImage(bgImg)) {
      cells.push([makePicture(document, bgImg)]);
    }
    const content = [];
    const h1 = element.querySelector("h1");
    if (h1) {
      const heading = document.createElement("h1");
      heading.innerHTML = h1.innerHTML;
      content.push(heading);
    }
    const promoBox = element.querySelector(".c-headerHomepage__promoBox");
    if (promoBox) {
      const promoTitle = promoBox.querySelector("h2, .c-headerHomepage__promoTitle");
      if (promoTitle) {
        const h2 = document.createElement("h2");
        h2.innerHTML = promoTitle.innerHTML;
        content.push(h2);
      }
      const badge = promoBox.querySelector(".c-badge2__label");
      if (badge && badge.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = badge.textContent.trim();
        content.push(p);
      }
      const promoText = promoBox.querySelector(".c-promoBox__text");
      if (promoText && promoText.textContent.trim()) {
        const paras = promoText.querySelectorAll("p");
        if (paras.length) {
          paras.forEach((para) => content.push(para));
        } else {
          const p = document.createElement("p");
          p.innerHTML = promoText.innerHTML;
          content.push(p);
        }
      }
      const desc = promoBox.querySelector(".c-headerHomepage__promoDesc");
      if (desc && desc.textContent.trim()) {
        const p = document.createElement("p");
        p.innerHTML = desc.innerHTML;
        content.push(p);
      }
      const ctaLinks = promoBox.querySelectorAll(".c-headerHomepage__promoCta a[href]");
      ctaLinks.forEach((a) => {
        const link = document.createElement("a");
        link.href = a.getAttribute("href");
        link.textContent = a.textContent.trim().replace(/\s+/g, " ");
        const p = document.createElement("p");
        p.append(link);
        content.push(p);
      });
    }
    const trust = element.querySelector(".c-headerHomepage__reviews, .c-trustIndicator");
    if (trust) {
      const note = trust.querySelector(".c-rating2__note");
      if (note) {
        const hidden = note.querySelector(".u-visibilityHidden");
        let text = note.textContent;
        if (hidden) text = text.replace(hidden.textContent, "");
        text = text.replace(/\s+/g, "").trim();
        if (text) {
          const p = document.createElement("p");
          p.textContent = text;
          content.push(p);
        }
      }
      trust.querySelectorAll("img").forEach((img) => {
        if (img.closest(".c-rating2")) return;
        if (!isRealImage(img)) return;
        const p = document.createElement("p");
        p.append(makePicture(document, img));
        content.push(p);
      });
    }
    cells.push([content]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-promo-box", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-contact.js
  function makePicture2(document, img) {
    const picture = document.createElement("picture");
    const newImg = document.createElement("img");
    newImg.src = img.getAttribute("src");
    newImg.alt = img.getAttribute("alt") || "";
    picture.append(newImg);
    return picture;
  }
  function parse2(element, { document }) {
    const cells = [];
    element.querySelectorAll(":scope > li").forEach((item) => {
      var _a, _b;
      const card = item.querySelector(".c-contactCard5") || item;
      const imageCell = [];
      const img = card.querySelector(".c-contactCard5__canva img, img.c-contactCard5__img");
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        imageCell.push(makePicture2(document, img));
      }
      const textCell = [];
      const titleEl = card.querySelector(".c-contactCard5__title");
      const titleText = titleEl ? titleEl.textContent.trim().replace(/\s+/g, " ") : "";
      const href = card.tagName === "A" ? card.getAttribute("href") : (_b = (_a = card.querySelector("a[href]") || {}).getAttribute) == null ? void 0 : _b.call(_a, "href");
      if (titleText) {
        const h3 = document.createElement("h3");
        if (href) {
          const a = document.createElement("a");
          a.href = href;
          a.textContent = titleText;
          h3.append(a);
        } else {
          h3.textContent = titleText;
        }
        textCell.push(h3);
      }
      const textEl = card.querySelector(".c-contactCard5__text");
      if (textEl && textEl.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = textEl.textContent.trim().replace(/\s+/g, " ");
        textCell.push(p);
      }
      if (imageCell.length || textCell.length) {
        cells.push([imageCell, textCell]);
      }
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-contact", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-banner.js
  function parse3(element, { document }) {
    const cells = [];
    const cards = element.querySelectorAll(".c-eventBanner3Card");
    const items = cards.length ? [...cards] : [element];
    items.forEach((card) => {
      const imageCell = [];
      const img = card.querySelector(".c-eventBanner3Card__canva img, img.c-eventBanner3Card__img");
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        const picture = document.createElement("picture");
        const newImg = document.createElement("img");
        newImg.src = img.getAttribute("src");
        newImg.alt = img.getAttribute("alt") || "";
        picture.append(newImg);
        imageCell.push(picture);
      }
      const textCell = [];
      const title = card.querySelector(".c-eventBanner3Card__title");
      if (title) {
        const paras = title.querySelectorAll("p");
        if (paras.length) {
          paras.forEach((p) => {
            if (p.textContent.trim()) textCell.push(p);
          });
        } else if (title.textContent.trim()) {
          const p = document.createElement("p");
          p.innerHTML = title.innerHTML;
          textCell.push(p);
        }
      }
      const desc = card.querySelector(".c-eventBanner3Card__desc");
      if (desc) {
        const paras = desc.querySelectorAll("p");
        if (paras.length) {
          paras.forEach((p) => {
            if (p.textContent.trim()) textCell.push(p);
          });
        } else if (desc.textContent.trim()) {
          const p = document.createElement("p");
          p.innerHTML = desc.innerHTML;
          textCell.push(p);
        }
      }
      card.querySelectorAll(".c-btnWrapper a[href]").forEach((a) => {
        const link = document.createElement("a");
        link.href = a.getAttribute("href");
        link.textContent = a.textContent.trim().replace(/\s+/g, " ");
        const p = document.createElement("p");
        p.append(link);
        textCell.push(p);
      });
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-banner", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/tabs-icon-cards.js
  function makePicture3(document, img) {
    const picture = document.createElement("picture");
    const newImg = document.createElement("img");
    newImg.src = img.getAttribute("src");
    newImg.alt = img.getAttribute("alt") || "";
    picture.append(newImg);
    return picture;
  }
  function isRealImage2(img) {
    const src = img && (img.getAttribute("src") || "");
    return !!src && !src.startsWith("data:") && !src.startsWith("blob:");
  }
  function parse4(element, { document }) {
    const cells = [];
    const tabLinks = [...element.querySelectorAll(".c-tabsOptionsServices__nav a.c-tabsOptionsServices__link")];
    const panels = [...element.querySelectorAll(".c-tabsOptionsServices__panel")];
    tabLinks.forEach((link, i) => {
      const labelCell = [];
      const icon = link.querySelector("img");
      if (isRealImage2(icon)) labelCell.push(makePicture3(document, icon));
      const labelEl = link.querySelector(".c-tabsOptionsServices__label");
      const labelText = (labelEl || link).textContent.trim().replace(/\s+/g, " ");
      if (labelText) {
        const p = document.createElement("p");
        p.textContent = labelText;
        labelCell.push(p);
      }
      const targetId = (link.getAttribute("href") || "").replace(/^#/, "");
      let panel = null;
      if (targetId) panel = panels.find((pn) => pn.id === targetId) || null;
      if (!panel) panel = panels[i] || null;
      const panelCell = [];
      if (panel) {
        panel.querySelectorAll(".c-tabsOptionsServicesCard").forEach((card) => {
          const img = card.querySelector(".c-tabsOptionsServicesCard__imgWrapper img, img.c-tabsOptionsServicesCard__img");
          if (isRealImage2(img)) panelCell.push(makePicture3(document, img));
          const badge = card.querySelector(".c-badge2__label");
          if (badge && badge.textContent.trim()) {
            const p = document.createElement("p");
            p.textContent = badge.textContent.trim();
            panelCell.push(p);
          }
          const title = card.querySelector(".c-tabsOptionsServicesCard__title");
          if (title) {
            const h3 = document.createElement("h3");
            const a = title.querySelector("a[href]");
            if (a) {
              const newA = document.createElement("a");
              newA.href = a.getAttribute("href");
              newA.textContent = a.textContent.trim().replace(/\s+/g, " ");
              h3.append(newA);
            } else {
              h3.textContent = title.textContent.trim().replace(/\s+/g, " ");
            }
            panelCell.push(h3);
          }
          card.querySelectorAll(".c-tabsOptionsServicesCard__textPromo, .c-tabsOptionsServicesCard__text").forEach((t) => {
            if (!t.textContent.trim()) return;
            const p = document.createElement("p");
            p.innerHTML = t.innerHTML;
            panelCell.push(p);
          });
        });
      }
      cells.push([labelCell, panelCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "tabs-icon-cards", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-highlight.js
  function parse5(element, { document }) {
    const cells = [];
    element.querySelectorAll("article.c-quickAccess2Card").forEach((card) => {
      const imageCell = [];
      const img = card.querySelector(".c-quickAccess2Card__imgWrapper img, img.c-quickAccess2Card__img");
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        const picture = document.createElement("picture");
        const newImg = document.createElement("img");
        newImg.src = img.getAttribute("src");
        newImg.alt = img.getAttribute("alt") || "";
        picture.append(newImg);
        imageCell.push(picture);
      }
      const textCell = [];
      const badge = card.querySelector(".c-badge2__label");
      if (badge && badge.textContent.trim()) {
        const p = document.createElement("p");
        p.textContent = badge.textContent.trim();
        textCell.push(p);
      }
      const title = card.querySelector(".c-quickAccess2Card__title");
      if (title) {
        const h3 = document.createElement("h3");
        const a = title.querySelector("a[href]");
        const text = title.textContent.trim().replace(/\s+/g, " ");
        if (a) {
          const newA = document.createElement("a");
          newA.href = a.getAttribute("href");
          newA.textContent = text;
          h3.append(newA);
        } else {
          h3.textContent = text;
        }
        textCell.push(h3);
      }
      card.querySelectorAll(".c-quickAccess2Card__desc, .c-quickAccess2Card__promo").forEach((t) => {
        if (!t.textContent.trim()) return;
        const p = document.createElement("p");
        p.innerHTML = t.innerHTML;
        p.querySelectorAll("i, em").forEach((it) => {
          const txt = it.textContent.replace(/[​-‍﻿]/g, "");
          if (!/[A-Za-zÀ-ÿ0-9]/.test(txt)) it.replaceWith(document.createTextNode(txt));
        });
        textCell.push(p);
      });
      cells.push([imageCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-highlight", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/accordion-faq.js
  function parse6(element, { document }) {
    const cells = [];
    element.querySelectorAll(".c-accordion2__section").forEach((section) => {
      const tab = section.querySelector(".c-accordion2__tab");
      const button = tab && tab.querySelector(".c-accordion2__button");
      const question = (button || tab ? (button || tab).textContent : "").trim().replace(/\s+/g, " ");
      if (!question) return;
      const panel = section.querySelector(".c-accordion2__panelInner, .c-accordion2__panel");
      const answer = [];
      if (panel) {
        const wysiwygs = panel.querySelectorAll(".c-wysiwyg");
        const roots = wysiwygs.length ? [...wysiwygs] : [panel];
        roots.forEach((root) => {
          [...root.children].forEach((child) => {
            if (child.textContent.trim() || child.querySelector("img, picture")) answer.push(child);
          });
        });
      }
      cells.push([question, answer]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "accordion-faq", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-icon.js
  function parse7(element, { document }) {
    const cells = [];
    element.querySelectorAll("li.c-reinsurance__item").forEach((item) => {
      const iconCell = [];
      const img = item.querySelector("img.c-reinsurance__icon") || item.querySelector(":scope > img");
      if (img && img.getAttribute("src") && !img.getAttribute("src").startsWith("data:")) {
        const picture = document.createElement("picture");
        const newImg = document.createElement("img");
        newImg.src = img.getAttribute("src");
        newImg.alt = img.getAttribute("alt") || "";
        picture.append(newImg);
        iconCell.push(picture);
      }
      const textCell = [];
      const title = item.querySelector(".c-reinsurance__itemTitle");
      if (title && title.textContent.trim()) {
        const level = /^H[1-6]$/.test(title.tagName) ? title.tagName.toLowerCase() : "h3";
        const h = document.createElement(level);
        h.textContent = title.textContent.trim().replace(/\s+/g, " ");
        textCell.push(h);
      }
      const desc = item.querySelector(".c-reinsurance__itemDesc");
      if (desc) {
        const root = desc.querySelector(".c-wysiwyg") || desc;
        const children = [...root.children].filter((c) => c.textContent.trim());
        if (children.length) {
          children.forEach((c) => textCell.push(c));
        } else if (root.textContent.trim()) {
          const p = document.createElement("p");
          p.innerHTML = root.innerHTML;
          textCell.push(p);
        }
      }
      cells.push([iconCell, textCell]);
    });
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-icon", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-info.js
  function parse8(element, { document }) {
    const row = [];
    element.querySelectorAll(":scope > .c-column__col").forEach((col) => {
      const cell = [];
      const info = col.querySelector(".c-infoBlock4") || col;
      const icon = info.querySelector(".c-infoBlock4__content > img, img.c-infoBlock4__icon");
      if (icon && icon.getAttribute("src") && !/^(data|blob):/.test(icon.getAttribute("src"))) {
        const picture = document.createElement("picture");
        const img = document.createElement("img");
        img.src = icon.getAttribute("src");
        img.alt = icon.getAttribute("alt") || "";
        picture.append(img);
        const p = document.createElement("p");
        p.append(picture);
        cell.push(p);
      }
      const title = info.querySelector(".c-infoBlock4__title");
      if (title && title.textContent.trim()) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = title.textContent.trim().replace(/\s+/g, " ");
        p.append(strong);
        cell.push(p);
      }
      const body = info.querySelector(".c-infoBlock4__body .c-wysiwyg") || info.querySelector(".c-wysiwyg");
      if (body) {
        [...body.children].forEach((child) => {
          if (child.textContent.trim()) cell.push(child);
        });
      }
      row.push(cell);
    });
    const cells = row.length ? [row] : [];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-info", cells });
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
  function transform2(hookName, element, payload) {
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

  // tools/importer/import-home.js
  var PAGE_TEMPLATE = {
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
  var parsers = {
    "hero-promo-box": parse,
    "cards-contact": parse2,
    "columns-banner": parse3,
    "tabs-icon-cards": parse4,
    "cards-highlight": parse5,
    "accordion-faq": parse6,
    "cards-icon": parse7,
    "columns-info": parse8
  };
  var sectionTransformers = [transform2];
  var fragmentTransformers = [];
  var lateTransformers = [...sectionTransformers, ...fragmentTransformers];
  var correctionTransformers = [];
  var transformers = [transform, ...lateTransformers, ...correctionTransformers];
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
  var import_home_default = {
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
  return __toCommonJS(import_home_exports);
})();
