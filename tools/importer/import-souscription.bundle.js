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

  // tools/importer/data/souscription-content.js
  var STEP_SECTIONS = [
    {
      etape: "\xC9nergies",
      html: "<h2>S\xE9lectionnez vos \xE9nergies</h2><p>Pour plus de simplicit\xE9, r\xE9unissez vos deux \xE9nergies sous un m\xEAme contrat.</p>"
    },
    {
      etape: "Client",
      html: "<h2>\xCAtes-vous d\xE9j\xE0 chez ENGIE ?</h2>"
    },
    {
      etape: "Date",
      html: "<h2>S\xE9lectionnez votre date de d\xE9but de contrat</h2><p>[formulaire]</p><p>En choisissant cette date de d\xE9but de contrat(s), je demande que l\u2019ex\xE9cution de mon contrat commence avant la fin du d\xE9lai de r\xE9tractation et suis inform\xE9(e) qu\u2019en cas de r\xE9tractation, je serais redevable envers le fournisseur ENGIE de la fourniture d\u2019\xE9nergie jusqu\u2019\xE0 la communication de ma d\xE9cision de r\xE9tractation.</p><p><strong>Important :</strong> cette date d\xE9pend des d\xE9lais de prise en charge du distributeur d\u2019\xE9nergie (ENEDIS pour l\u2019\xE9lectricit\xE9, GRDF pour le gaz).</p>"
    },
    {
      etape: "Adresse",
      situation: "Emm\xE9nagement",
      html: "<h2>Localisez votre nouveau logement</h2><p>Vous emm\xE9nagez ? Pour l\u2019\xE9lectricit\xE9, le PDL (PRM) est disponible sur votre compteur Linky, en appuyant sur la touche + de votre compteur.</p><p>[formulaire]</p><p>En cliquant sur le bouton \u201Cvalider\u201D, j\u2019autorise express\xE9ment ENGIE \xE0 demander, en mon nom et pour mon compte, au gestionnaire de r\xE9seau de distribution, et \xE0 recevoir de ce dernier, mes donn\xE9es de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres \xE9lectricit\xE9 et/ou de gaz naturel adapt\xE9es \xE0 ces informations.</p>"
    },
    {
      etape: "Adresse",
      situation: "Changement de fournisseur",
      html: "<h2>Localisez votre logement</h2><p><strong>Souscription plus rapide :</strong> Vous changez de fournisseur ? Le PDL (pour l\u2019\xE9lectricit\xE9) et le PCE (pour le gaz) sont compos\xE9s de 14 chiffres et se trouvent sur vos factures d\u2019\xE9nergie.</p><p>[formulaire]</p><p>En cliquant sur le bouton \u201Cvalider\u201D, j\u2019autorise express\xE9ment ENGIE \xE0 demander, en mon nom et pour mon compte, au gestionnaire de r\xE9seau de distribution, et \xE0 recevoir de ce dernier, mes donn\xE9es de consommation ainsi que ma puissance souscrite et mon option tarifaire, afin de me proposer des offres \xE9lectricit\xE9 et/ou de gaz naturel adapt\xE9es \xE0 ces informations.</p>"
    },
    {
      etape: "Offre",
      html: "<h2>Nos offres pour vous</h2><p>Prenez quelques instants pour calculer d\xE8s maintenant votre budget mensuel en \xE9nergie \xE0 partir de vos habitudes de consommation. Votre demande de souscription sera trait\xE9e encore plus rapidement.</p>",
      offres: true,
      after: "<h3>\xC0 retrouver dans toutes nos offres</h3>",
      reassurance: true
    },
    {
      etape: "Options",
      html: "<h2>Mes options (facultatif)</h2><p>Les options compatibles avec mon offre !</p>",
      options: true,
      after: "<p>Pour toutes nos offres, le prix des options/services sera int\xE9gr\xE9 dans vos mensualit\xE9s. R\xE9siliable \xE0 tout moment, ces services sont 100% sans engagement de dur\xE9e !</p>"
    },
    {
      etape: "Coordonn\xE9es",
      html: "<h2>Mes coordonn\xE9es personnelles</h2><p>[formulaire]</p><h3>Vos documents et factures</h3><p><strong>Vos factures seront disponibles dans votre Espace Client</strong></p><p>Un e-mail vous pr\xE9vient du montant et de la date de pr\xE9l\xE8vement, le jour m\xEAme de l\u2019\xE9dition de votre facture.</p><p>Vous pouvez vous inscrire gratuitement sur la liste d\u2019opposition au d\xE9marchage t\xE9l\xE9phonique, dans le cadre du dispositif Bloctel.</p>"
    },
    {
      etape: "Relev\xE9s",
      html: "<h2>Mes relev\xE9s de compteur du logement (facultatif)</h2><p>En renseignant maintenant vos relev\xE9s de compteur, vous \xE9vitez les \xE9ventuels frais de d\xE9placement d\u2019un technicien ENEDIS/GRDF et acc\xE9l\xE9rez la mise en place de votre souscription.</p><h3>Mes relev\xE9s de compteur</h3><p>Ces donn\xE9es se trouvent sur votre compteur. Pour un emm\xE9nagement, saisir les relev\xE9s du nouveau logement.</p><p>[formulaire]</p><p>Un conseiller vous recontactera plus tard pour r\xE9cup\xE9rer vos relev\xE9s de compteur si n\xE9cessaire.</p>"
    },
    {
      etape: "Paiement",
      html: "<h2>Mes coordonn\xE9es bancaires</h2><p><strong>Le pr\xE9l\xE8vement mensuel : simple et automatique</strong></p><p>Chaque mois : vous r\xE9glez un montant identique, par pr\xE9l\xE8vement automatique, \xE0 la m\xEAme date pendant 11 mois. Le 12e mois : vous recevez votre facture annuelle. Si vous avez moins consomm\xE9 que pr\xE9vu, nous vous remboursons la diff\xE9rence. Sinon, vous r\xE9glez ce qui reste \xE0 payer.</p><p>[formulaire]</p><p>Vos donn\xE9es sont s\xE9curis\xE9es. Votre IBAN nous permet de mettre en place le pr\xE9l\xE8vement automatique. Vous ne serez pas pr\xE9lev\xE9 avant l\u2019activation de votre contrat.</p><p>Un conseiller vous appellera pour calculer pr\xE9cis\xE9ment votre mensualit\xE9 et finaliser votre souscription. Un peu plus tard, nous activerons votre contrat et d\xE9clencherons votre premier pr\xE9l\xE8vement.</p>"
    },
    {
      etape: "Mandat",
      html: "<h2>Mon mandat SEPA</h2><p>J\u2019autorise ENGIE \xE0 pr\xE9lever mon compte en signant cette demande d\u2019autorisation de pr\xE9l\xE8vement que je transmets \xE0 ma banque.</p><p>[formulaire]</p>"
    },
    {
      etape: "Confirmation",
      situation: "Emm\xE9nagement",
      html: '<h2>Merci de nous avoir fait confiance {prenom}</h2><p>Votre contrat commence le {date}</p><p>Nous vous avons envoy\xE9 un r\xE9capitulatif par mail.</p><p><strong>Important :</strong> si des informations sont n\xE9cessaires, vous serez contact\xE9(e) par t\xE9l\xE9phone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.</p><h3>Ma souscription est termin\xE9e ! Et maintenant ?</h3><ol><li><strong>Je signe mon contrat</strong><br>Apr\xE8s votre souscription, vous recevrez votre contrat par email sous 24 heures. Si un technicien doit intervenir pour r\xE9tablir votre compteur, nous conviendrons ensemble du cr\xE9neau horaire de son passage.</li><li><strong>Je re\xE7ois ma facture de souscription</strong><br>Votre facture de souscription est disponible 72 h apr\xE8s l\u2019activation de votre contrat dans votre Espace Client (10 jours si vous avez opt\xE9 pour la facture papier). La facture de souscription comprend au maximum 2 mois d\u2019abonnement (gaz et/ou \xE9lectricit\xE9) ainsi que les frais de mise en service.</li><li><strong>J\u2019active mon Espace Client et j\u2019agis avec ENGIE !</strong><br>Connectez-vous d\xE8s maintenant \xE0 votre Espace Client pour acc\xE9der \xE0 vos services et conseils personnalis\xE9s : consulter et comprendre vos factures, suivi de consommation, ...</li></ol><p><strong><a href="/">Retour au site</a></strong></p>'
    },
    {
      etape: "Confirmation",
      situation: "Changement de fournisseur",
      html: '<h2>Merci de nous avoir fait confiance {prenom}</h2><p>Votre contrat commence le {date}</p><p>Nous vous avons envoy\xE9 un r\xE9capitulatif par mail.</p><p><strong>Important :</strong> si des informations sont n\xE9cessaires, vous serez contact\xE9(e) par t\xE9l\xE9phone par un conseiller ENGIE dans moins de 48 heures pour finaliser votre souscription. Merci de vous rendre disponible.</p><h3>Ma souscription est termin\xE9e ! Et maintenant ?</h3><ol><li><strong>Je signe mon contrat</strong><br>Vous recevez votre contrat par e-mail (ou par courrier). Vous le validez par une signature \xE9lectronique simple et rapide. Important : il peut y avoir un d\xE9lai allant jusqu\u2019\xE0 30 jours entre le traitement de la demande et l\u2019activation de votre contrat.</li><li><strong>Je re\xE7ois ma facture de souscription</strong><br>Vous recevez votre facture de souscription environ 10 jours apr\xE8s la date d\u2019effet. Celle-ci comprend uniquement le paiement en avance de 2 mois d\u2019abonnement maximum, pour chaque \xE9nergie souscrite. La r\xE9siliation de contrat chez votre ancien fournisseur est automatique, vous n\u2019avez rien \xE0 faire.</li><li><strong>J\u2019active mon Espace Client et j\u2019agis avec ENGIE !</strong><br>Connectez-vous d\xE8s maintenant \xE0 votre Espace Client pour acc\xE9der \xE0 vos services et conseils personnalis\xE9s : consulter et comprendre vos factures, suivi de consommation, ...</li></ol><p><strong><a href="/">Retour au site</a></strong></p>'
    }
  ];
  var OFFERS = [
    ["Elec R\xE9f\xE9rence 3 ans", "\xE9lectricit\xE9", "79", "Promo", "<p>Votre prix du kWh HTT fixe pendant 3 ans</p><p><strong>100\u20AC TTC offerts</strong></p>"],
    ["Happy Week-end", "\xE9lectricit\xE9", "74", "Nouveaut\xE9", "<p>Votre prix du kWh HTT fixe 3 ans avec -30 % les week-ends et jours f\xE9ri\xE9s</p><p><strong>100\u20AC TTC offerts</strong></p>"],
    ["Elec\u2019Car", "\xE9lectricit\xE9", "82", "", "<p>Rechargez votre v\xE9hicule avec -50% sur le prix du kWh la nuit</p>"],
    ["Gaz R\xE9f\xE9rence 3 ans", "gaz", "96", "Promo", "<p>Votre prix du kWh HTT fixe pendant 3 ans</p><p><strong>100\u20AC TTC offerts</strong></p>"],
    ["Duo R\xE9f\xE9rence 3 ans", "\xE9lectricit\xE9, gaz", "168", "Promo", "<p>L\u2019\xE9lectricit\xE9 verte et le gaz naturel r\xE9unis dans un m\xEAme contrat, prix du kWh HTT fixe 3 ans</p><p><strong>200\u20AC TTC offerts</strong></p>"]
  ];
  var OPTIONS = [
    ["Elec Vert + & Gaz Vert +", "\xE9lectricit\xE9, gaz", "3", "<p>Soutenez les producteurs d\u2019\xE9nergie verte en France</p>"],
    ["Assurance Facture", "\xE9lectricit\xE9, gaz", "4,50", "<p>Vos factures d\u2019\xE9nergie prises en charge en cas d\u2019impr\xE9vu</p>"],
    ["D\xE9pannage Express", "\xE9lectricit\xE9, gaz", "6", "<p>Un professionnel chez vous pour vos pannes d\u2019\xE9lectricit\xE9 ou de gaz</p>"],
    ["Ma conso+", "\xE9lectricit\xE9", "3,99", "<p>Un kit \xE0 installer facilement sur votre compteur Linky : vos consommations en temps r\xE9el</p>"]
  ];
  var TELV4 = "https://particuliers.engie.fr/content/dam/images/bf/TELV4/";
  var REASSURANCE = [
    [`${TELV4}resilier-demenagement.svg`, "<p><strong>La libert\xE9 de r\xE9silier</strong> quand vous le voulez, sans engagement de dur\xE9e ni frais de r\xE9siliation</p>"],
    [`${TELV4}service-client.svg`, "<p><strong>Service client 7/7j par t\xE9l\xE9phone ou par chat<sup>(4)</sup>,</strong> c\u2019est la garantie d\u2019avoir un conseiller disponible pour r\xE9pondre \xE0 toutes vos questions quand vous le souhaitez</p>"],
    [`${TELV4}electricite-verte.svg`, "<p><strong>Des offres d\u2019\xE9lectricit\xE9 verte<sup>(1)</sup></strong> certifi\xE9es par des garanties d\u2019origine (hydraulique, \xE9olienne et solaire)</p>"],
    [`${TELV4}facture-en-ligne.svg`, "<p><strong>Le service Facture en Ligne</strong>. Votre facture est disponible dans votre <strong>Espace Client</strong>. Fini le papier !</p>"]
  ];

  // tools/importer/parsers/souscription-offres.js
  function parse2(element, { document }) {
    const html = (v) => {
      const d = document.createElement("div");
      d.innerHTML = v;
      return d;
    };
    const cells = [["Nom", "\xC9nergies", "Prix (\u20AC/mois)", "Badge", "Description"]];
    OFFERS.forEach(([name, energies, price, badge, desc]) => cells.push([name, energies, price, badge, html(desc)]));
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "Souscription Offres", cells }));
  }

  // tools/importer/parsers/souscription-options.js
  function parse3(element, { document }) {
    const html = (v) => {
      const d = document.createElement("div");
      d.innerHTML = v;
      return d;
    };
    const cells = [["Nom", "\xC9nergies", "Prix (\u20AC/mois)", "Description"]];
    OPTIONS.forEach(([name, energies, price, desc]) => cells.push([name, energies, price, html(desc)]));
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "Souscription Options", cells }));
  }

  // tools/importer/parsers/souscription-reassurance.js
  function parse4(element, { document }) {
    const cells = REASSURANCE.map(([src, text]) => {
      const pic = document.createElement("picture");
      const img = document.createElement("img");
      img.src = src;
      img.alt = "";
      pic.append(img);
      const cell = document.createElement("div");
      cell.innerHTML = text;
      return [pic, cell];
    });
    element.replaceWith(WebImporter.Blocks.createBlock(document, { name: "cards-icon", cells }));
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
    const steps = STEP_SECTIONS.map((step, i) => {
      const div = document.createElement("div");
      div.className = "k-sous-step";
      div.setAttribute("data-key", String(i));
      div.innerHTML = step.html;
      const placeholder = (cls) => {
        const el = document.createElement("div");
        el.className = cls;
        div.append(el);
      };
      if (step.offres) placeholder("k-sous-offres");
      if (step.options) placeholder("k-sous-options");
      if (step.after) div.insertAdjacentHTML("beforeend", step.after);
      if (step.reassurance) placeholder("k-sous-reassurance");
      const meta = { "\xC9tape": step.etape };
      if (step.situation) meta.Situation = step.situation;
      div.append(WebImporter.Blocks.createBlock(document, { name: "Section Metadata", cells: meta }));
      return div;
    });
    const site = element.querySelector("#siteContent") || element.querySelector("main") || element;
    site.textContent = "";
    [promoOut, projet, ...steps, legalOut].filter(Boolean).forEach((el) => site.append(el));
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
          '#siteContent > .k-sous-step[data-key="0"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="0"]'
        ]
      },
      {
        "id": "rc-step-1",
        "name": "Funnel step 1",
        "selector": [
          '#siteContent > .k-sous-step[data-key="1"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="1"]'
        ]
      },
      {
        "id": "rc-step-2",
        "name": "Funnel step 2",
        "selector": [
          '#siteContent > .k-sous-step[data-key="2"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="2"]'
        ]
      },
      {
        "id": "rc-step-3",
        "name": "Funnel step 3",
        "selector": [
          '#siteContent > .k-sous-step[data-key="3"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="3"]'
        ]
      },
      {
        "id": "rc-step-4",
        "name": "Funnel step 4",
        "selector": [
          '#siteContent > .k-sous-step[data-key="4"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="4"]'
        ]
      },
      {
        "id": "rc-step-5",
        "name": "Funnel step 5",
        "selector": [
          '#siteContent > .k-sous-step[data-key="5"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="5"]'
        ]
      },
      {
        "id": "rc-step-6",
        "name": "Funnel step 6",
        "selector": [
          '#siteContent > .k-sous-step[data-key="6"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="6"]'
        ]
      },
      {
        "id": "rc-step-7",
        "name": "Funnel step 7",
        "selector": [
          '#siteContent > .k-sous-step[data-key="7"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="7"]'
        ]
      },
      {
        "id": "rc-step-8",
        "name": "Funnel step 8",
        "selector": [
          '#siteContent > .k-sous-step[data-key="8"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="8"]'
        ]
      },
      {
        "id": "rc-step-9",
        "name": "Funnel step 9",
        "selector": [
          '#siteContent > .k-sous-step[data-key="9"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="9"]'
        ]
      },
      {
        "id": "rc-step-10",
        "name": "Funnel step 10",
        "selector": [
          '#siteContent > .k-sous-step[data-key="10"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="10"]'
        ]
      },
      {
        "id": "rc-step-11",
        "name": "Funnel step 11",
        "selector": [
          '#siteContent > .k-sous-step[data-key="11"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="11"]'
        ]
      },
      {
        "id": "rc-step-12",
        "name": "Funnel step 12",
        "selector": [
          '#siteContent > .k-sous-step[data-key="12"]'
        ],
        "style": null,
        "blocks": [],
        "defaultContent": [
          '.k-sous-step[data-key="12"]'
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
  var parsers = {
    "souscription": parse,
    "souscription-offres": parse2,
    "souscription-options": parse3,
    "souscription-reassurance": parse4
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
