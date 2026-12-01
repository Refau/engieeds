import { createOptimizedPicture, toClassName } from '../../scripts/aem.js';

const HEADING = /^H[2-6]$/;

function isPictureOnly(node) {
  return (node.tagName === 'PICTURE' || !!node.querySelector?.('picture'))
    && node.textContent.trim() === '';
}

/**
 * Group a panel's flat content into cards: a new card starts at each
 * stand-alone picture, or at a heading when the current card already has one.
 * Returns null when the panel has no headings (content left as authored).
 */
function buildCards(panelCell) {
  const nodes = [...panelCell.children];
  if (!nodes.some((n) => HEADING.test(n.tagName))) return null;

  const cards = [];
  let current = null;
  nodes.forEach((node) => {
    const picOnly = isPictureOnly(node);
    const heading = HEADING.test(node.tagName);
    if (!current
      || (picOnly && (current.hasHeading || current.image))
      || (heading && current.hasHeading)) {
      current = { image: null, body: [], hasHeading: false };
      cards.push(current);
    }
    if (picOnly && !current.image && !current.hasHeading) {
      current.image = node;
    } else {
      if (heading) current.hasHeading = true;
      current.body.push(node);
    }
  });

  const ul = document.createElement('ul');
  ul.className = 'tabs-icon-cards-cards';
  cards.forEach((card) => {
    const li = document.createElement('li');
    li.className = 'tabs-icon-cards-card';
    if (card.image) {
      const img = document.createElement('div');
      img.className = 'tabs-icon-cards-card-image';
      img.append(card.image);
      li.append(img);
    }
    const body = document.createElement('div');
    body.className = 'tabs-icon-cards-card-body';
    body.append(...card.body);
    // short, link-free paragraph before the heading is a badge (e.g. "Promo")
    const h = body.querySelector('h2, h3, h4, h5, h6');
    let prev = h?.previousElementSibling;
    while (prev) {
      if (prev.tagName === 'P' && !prev.querySelector('a, picture')
        && prev.textContent.trim().length <= 20) {
        prev.classList.add('tabs-icon-cards-card-badge');
        li.classList.add('tabs-icon-cards-promo');
      }
      prev = prev.previousElementSibling;
    }
    // on a promo card, the first paragraph after the heading is the offer line
    if (li.classList.contains('tabs-icon-cards-promo')) {
      const offer = h.nextElementSibling;
      if (offer?.tagName === 'P') offer.classList.add('tabs-icon-cards-card-offer');
    }
    li.append(body);
    const links = li.querySelectorAll('a[href]');
    if (links.length === 1) {
      li.classList.add('tabs-icon-cards-linked');
      links[0].classList.add('tabs-icon-cards-link');
    }
    ul.append(li);
  });
  return ul;
}

export default function decorate(block) {
  const tablist = document.createElement('div');
  tablist.className = 'tabs-icon-cards-list';
  tablist.setAttribute('role', 'tablist');

  const rows = [...block.children].filter((row) => row.firstElementChild);
  const used = new Set();

  rows.forEach((row, i) => {
    const tab = row.firstElementChild;
    const panelCell = row.children[1];
    let id = toClassName(tab.textContent) || `tab-${i + 1}`;
    if (used.has(id)) id = `${id}-${i + 1}`;
    used.add(id);

    // panel
    const tabpanel = document.createElement('div');
    tabpanel.className = 'tabs-icon-cards-panel';
    tabpanel.id = `tabpanel-${id}`;
    tabpanel.setAttribute('aria-hidden', i !== 0);
    tabpanel.setAttribute('aria-labelledby', `tab-${id}`);
    tabpanel.setAttribute('role', 'tabpanel');
    if (panelCell) {
      const cards = buildCards(panelCell);
      if (cards) tabpanel.append(cards);
      else tabpanel.append(...panelCell.childNodes);
    }

    // tab button: optional icon + label
    const button = document.createElement('button');
    button.className = 'tabs-icon-cards-tab';
    button.id = `tab-${id}`;
    button.type = 'button';
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-controls', `tabpanel-${id}`);
    button.setAttribute('aria-selected', i === 0);
    const icon = tab.querySelector('picture, img');
    if (icon) {
      const iconWrap = document.createElement('span');
      iconWrap.className = 'tabs-icon-cards-tab-icon';
      iconWrap.append(icon.closest('picture') || icon);
      button.append(iconWrap);
    }
    const label = document.createElement('span');
    label.className = 'tabs-icon-cards-tab-label';
    label.textContent = tab.textContent.trim();
    button.append(label);

    button.addEventListener('click', () => {
      block.querySelectorAll('[role=tabpanel]').forEach((panel) => panel.setAttribute('aria-hidden', true));
      tablist.querySelectorAll('[role=tab]').forEach((btn) => btn.setAttribute('aria-selected', false));
      tabpanel.setAttribute('aria-hidden', false);
      button.setAttribute('aria-selected', true);
    });
    tablist.append(button);
    row.replaceWith(tabpanel);
  });

  block.prepend(tablist);

  block.querySelectorAll('.tabs-icon-cards-panel picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
