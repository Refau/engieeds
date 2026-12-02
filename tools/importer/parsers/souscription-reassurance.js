/* eslint-disable */
/* global WebImporter */
import { REASSURANCE } from '../data/souscription-content.js';

/**
 * Reassurance band of the Offre step, authored as a Cards Icon block (image | text).
 * Source: placeholder .k-sous-reassurance added by transformers/engie-souscription.js;
 * texts and icons from the tel4 funnel configuration (bandeauReassurance).
 */
export default function parse(element, { document }) {
  const cells = REASSURANCE.map(([src, text]) => {
    const pic = document.createElement('picture');
    const img = document.createElement('img');
    img.src = src;
    img.alt = '';
    pic.append(img);
    const cell = document.createElement('div');
    cell.innerHTML = text;
    return [pic, cell];
  });
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'cards-icon', cells }));
}
