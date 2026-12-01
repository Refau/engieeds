import { createOptimizedPicture } from '../../scripts/aem.js';

function optimizeImages(root, width) {
  root.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width }]));
  });
}

function isPictureOnly(el) {
  return el && el.querySelector('picture') && el.textContent.trim() === '';
}

/**
 * Split a single content cell into main (H1), promo box (H2 to its CTA)
 * and trust indicators (everything after the promo CTA).
 */
function splitContent(nodes) {
  const main = [];
  const promo = [];
  const trust = [];
  let zone = main;
  nodes.forEach((node) => {
    if (zone === main && node.tagName === 'H2') zone = promo;
    zone.push(node);
    if (zone === promo && !/^H[1-6]$/.test(node.tagName) && node.querySelector?.('a')) zone = trust;
  });
  return { main, promo, trust };
}

export default function decorate(block) {
  const rows = [...block.children];

  // background: first row (or first cell) holding only a picture
  let bg = null;
  const bgRow = rows.find((row) => isPictureOnly(row));
  if (bgRow) {
    bg = document.createElement('div');
    bg.className = 'hero-promo-box-bg';
    bg.append(...bgRow.querySelectorAll('picture'));
    bgRow.remove();
  }

  const cells = [...block.children].flatMap((row) => [...row.children]);
  let groups;
  if (cells.length >= 2) {
    // authored as separate cells: main | promo | trust
    groups = {
      main: [...cells[0].childNodes],
      promo: cells[1] ? [...cells[1].childNodes] : [],
      trust: cells.slice(2).flatMap((c) => [...c.childNodes]),
    };
  } else {
    const nodes = cells[0] ? [...cells[0].children] : [];
    groups = splitContent(nodes);
  }

  const content = document.createElement('div');
  content.className = 'hero-promo-box-content';

  const main = document.createElement('div');
  main.className = 'hero-promo-box-main';
  main.append(...groups.main);
  content.append(main);

  if (groups.promo.length) {
    const promo = document.createElement('div');
    promo.className = 'hero-promo-box-promo';
    promo.append(...groups.promo);
    // short, link-free paragraph right after the promo heading is the date badge
    const heading = promo.querySelector('h2, h3');
    const next = heading?.nextElementSibling;
    if (next && next.tagName === 'P' && !next.querySelector('a, picture')
      && next.textContent.trim().length > 0 && next.textContent.trim().length <= 40) {
      next.classList.add('hero-promo-box-badge');
    }
    content.append(promo);
  }

  if (groups.trust.length) {
    const trust = document.createElement('div');
    trust.className = 'hero-promo-box-trust';
    trust.append(...groups.trust);
    content.append(trust);
  }

  block.replaceChildren(...(bg ? [bg] : []), content);
  if (!bg) block.classList.add('no-image');
  optimizeImages(block, '2000');
}
