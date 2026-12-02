/* eslint-disable */
/* global WebImporter */
import { OPTIONS } from '../data/souscription-content.js';

/**
 * Souscription Options: one row per option, read by the souscription SPA (Options step).
 * Columns: Nom | Énergies | Prix (€/mois) | Description.
 * Source: placeholder .k-sous-options added by transformers/engie-souscription.js (sample options).
 */
export default function parse(element, { document }) {
  const html = (v) => { const d = document.createElement('div'); d.innerHTML = v; return d; };
  const cells = [['Nom', 'Énergies', 'Prix (€/mois)', 'Description']];
  OPTIONS.forEach(([name, energies, price, desc]) => cells.push([name, energies, price, html(desc)]));
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'Souscription Options', cells }));
}
