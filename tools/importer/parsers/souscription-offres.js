/* eslint-disable */
/* global WebImporter */
import { OFFERS } from '../data/souscription-content.js';

/**
 * Souscription Offres: one row per offer, read by the souscription SPA (Offre step).
 * Columns: Nom | Énergies | Prix (€/mois) | Badge | Description.
 * Source: placeholder .k-sous-offres added by transformers/engie-souscription.js (sample offers).
 */
export default function parse(element, { document }) {
  const html = (v) => { const d = document.createElement('div'); d.innerHTML = v; return d; };
  const cells = [['Nom', 'Énergies', 'Prix (€/mois)', 'Badge', 'Description']];
  OFFERS.forEach(([name, energies, price, badge, desc]) => cells.push([name, energies, price, badge, html(desc)]));
  element.replaceWith(WebImporter.Blocks.createBlock(document, { name: 'Souscription Offres', cells }));
}
