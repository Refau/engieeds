/* eslint-disable */
/* global WebImporter */

/**
 * Parser for the souscription block (ENGIE subscription funnel, step 1 card).
 * Source: .k-projet (rendered funnel app).
 * Rows are key | value pairs read by blocks/souscription/souscription.js:
 *   Titre      | step-1 card heading
 *   Accroche   | heading beside the card
 *   Image      | illustration
 *   Parrainage | gift image + referral code label
 *   Bouton     | CTA label
 * The other steps are page sections (see transformers/engie-souscription.js).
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

  const block = WebImporter.Blocks.createBlock(document, { name: 'souscription', cells });
  element.replaceWith(block);
}
