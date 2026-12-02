/* eslint-disable */
/* global WebImporter */
import {
  STEPS, TEXTS, OFFERS, OPTIONS, SAMPLE_ADDRESSES, AUTHORING, LIST_GROUPS,
} from '../../../blocks/souscription/souscription-config.js';

/**
 * Parser for the souscription block (ENGIE subscription funnel, step 1 card).
 * Source: .k-projet (rendered funnel app).
 * Rows are key | value pairs read by blocks/souscription/souscription.js:
 *   Titre      | step-1 card heading
 *   Accroche   | heading beside the card
 *   Image      | illustration
 *   Parrainage | gift image + referral code label
 *   Bouton     | CTA label
 * followed by every later step's texts and lists (groups from souscription-config.js
 * AUTHORING / LIST_GROUPS), written with the funnel's default values so authors can edit them.
 */
function picture(document, img) {
  if (!img || !img.getAttribute('src')) return null;
  const pic = document.createElement('picture');
  const out = document.createElement('img');
  out.src = img.getAttribute('src');
  out.alt = img.getAttribute('alt') || '';
  pic.append(out);
  return pic;
}

export default function parse(element, { document }) {
  const cells = [];
  const text = (sel) => {
    const el = element.querySelector(sel);
    return el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  };

  const title = text('.k-projectBox__title');
  if (title) cells.push(['Titre', title]);

  const hook = text('.k-projet__title');
  if (hook) {
    const h2 = document.createElement('h2');
    h2.textContent = hook;
    cells.push(['Accroche', h2]);
  }

  const bg = picture(document, element.querySelector('.k-projet__bgImg'));
  if (bg) cells.push(['Image', bg]);

  const promoLabel = element.querySelector('.k-promoInput .k-input__label');
  if (promoLabel) {
    const label = document.createElement('p');
    label.innerHTML = promoLabel.innerHTML.trim();
    const gift = picture(document, element.querySelector('.k-promoInput__img'));
    const cell = [];
    if (gift) cell.push(gift);
    cell.push(label);
    cells.push(['Parrainage', cell]);
  }

  const cta = text('.k-projectBox__cta');
  if (cta) cells.push(['Bouton', cta]);

  // later steps: one header row per group, then label | value rows (defaults from the config)
  const get = (path) => path.split('.').reduce((o, k) => (o ? o[k] : undefined), TEXTS);
  const htmlCell = (html) => { const d = document.createElement('div'); d.innerHTML = html; return d; };
  const energiesLabel = (list) => list.map((e) => (e === 'elec' ? 'électricité' : 'gaz')).join(', ');
  AUTHORING.forEach(({ group, fields }) => {
    cells.push([group]);
    fields.forEach(([label, path]) => {
      let value;
      if (path.startsWith('steps.')) value = STEPS.find((st) => st.id === path.slice(6)).label;
      else if (path === 'paiement.days') value = TEXTS.paiement.days.join(', ');
      else value = get(path);
      cells.push([label, htmlCell(String(value))]);
    });
  });
  const lists = {
    offres: OFFERS.map((o) => [o.name, energiesLabel(o.energies), o.badge || '', o.promo || '', o.desc, String(o.price)]),
    options: OPTIONS.map((o) => [o.name, energiesLabel(o.energies), o.desc, String(o.price)]),
    reassurance: TEXTS.offre.reassurance.map((r) => [htmlCell(r.html)]),
    etapesEMDM: TEXTS.confirmation.steps.EMDM.map((st) => [st.title, st.desc]),
    etapesCHF: TEXTS.confirmation.steps.CHF.map((st) => [st.title, st.desc]),
    adresses: SAMPLE_ADDRESSES.map((a) => [a]),
  };
  Object.entries(LIST_GROUPS).forEach(([key, { group, columns }]) => {
    cells.push([group]);
    cells.push(columns);
    lists[key].forEach((row) => cells.push(row));
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'souscription', cells });
  element.replaceWith(block);
}
