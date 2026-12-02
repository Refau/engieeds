/*
 * Souscription Offres — data table for the souscription SPA (Offres step).
 * One row per item; the SPA reads the rows and renders the cards, so this block
 * only marks itself as data. Columns: see README.md.
 */
export default function decorate(block) {
  block.classList.add('souscription-data');
}
