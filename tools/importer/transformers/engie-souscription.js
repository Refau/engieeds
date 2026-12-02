/* eslint-disable */
/* global WebImporter */
import { STEP_SECTIONS } from '../data/souscription-content.js';

/**
 * ENGIE subscription funnel (tel4) transformer — no-op on other pages.
 * The funnel is a client-rendered app: keep only its authorable parts
 * (promo box, step-1 card = souscription block, legal mentions) as direct
 * children of #siteContent, drop the app shell, funnel header and overlays.
 * Selectors come from tools/importer/bd-snapshots/.../projet.html (rendered DOM).
 */
export default function transform(hookName, element, payload) {
  if (hookName !== 'beforeTransform') return;
  const document = element.ownerDocument || payload.document;
  const app = element.querySelector('.k-tel4');
  if (!app) return;

  const promo = app.querySelector('.k-promoBox');
  const projet = app.querySelector('.k-projet');
  const legal = app.querySelector('.k-legalMention');

  // promo box -> default content paragraphs
  let promoOut = null;
  if (promo) {
    promoOut = document.createElement('div');
    promoOut.className = 'k-promoBox';
    const badge = promo.querySelector('.k-promoBox__header p');
    const hook = promo.querySelector('.k-promoBox__hook');
    const text = promo.querySelector('.k-promoBox__text p');
    if (badge) {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = badge.textContent.trim();
      p.append(strong);
      promoOut.append(p);
    }
    const p = document.createElement('p');
    if (hook) {
      const strong = document.createElement('strong');
      strong.textContent = hook.textContent.trim();
      p.append(strong, ' ');
    }
    if (text) p.insertAdjacentHTML('beforeend', text.innerHTML.trim());
    promoOut.append(p);
  }

  // legal mentions -> H2 + content
  let legalOut = null;
  if (legal) {
    legalOut = document.createElement('div');
    legalOut.className = 'k-legalMention';
    const title = legal.querySelector('[class*="btnText"]');
    if (title) {
      const h2 = document.createElement('h2');
      h2.textContent = title.textContent.trim();
      legalOut.append(h2);
    }
    const content = legal.querySelector('.c-wysiwyg');
    if (content) {
      // empty list items in the source render as stray bullets
      content.querySelectorAll('li').forEach((li) => { if (!li.textContent.trim()) li.remove(); });
      [...content.children].forEach((child) => {
        if (!child.textContent.trim() && !child.querySelector('img')) return;
        legalOut.append(child);
      });
    }
  }

  // one section per funnel step / panel (content shown by the SPA, one step at a time).
  // Defaults: tools/importer/data/souscription-content.js
  const steps = STEP_SECTIONS.map((step, i) => {
    const div = document.createElement('div');
    div.className = 'k-sous-step';
    div.setAttribute('data-key', String(i));
    div.innerHTML = step.html;
    const placeholder = (cls) => { const el = document.createElement('div'); el.className = cls; div.append(el); };
    if (step.offres) placeholder('k-sous-offres');
    if (step.options) placeholder('k-sous-options');
    if (step.after) div.insertAdjacentHTML('beforeend', step.after);
    if (step.reassurance) placeholder('k-sous-reassurance');
    const meta = { 'Étape': step.etape };
    if (step.situation) meta.Situation = step.situation;
    div.append(WebImporter.Blocks.createBlock(document, { name: 'Section Metadata', cells: meta }));
    return div;
  });

  // rebuild #siteContent with the authorable parts only
  const site = element.querySelector('#siteContent') || element.querySelector('main') || element;
  site.textContent = '';
  [promoOut, projet, ...steps, legalOut].filter(Boolean).forEach((el) => site.append(el));

  // keep only the funnel content: drops the funnel header, chat/survey widgets,
  // consent layers and tracking pixels that live outside #siteContent
  if (site !== element) element.replaceChildren(site);
  site.querySelectorAll('img[src*="bat.bing.com"], img[width="1"], img[height="1"]').forEach((img) => (img.closest('p') || img).remove());
}
