/* eslint-disable */
/* global WebImporter */

/**
 * Parser for tabs-icon-cards (ENGIE "Explorez les offres" tabs).
 * Source: section.c-tabsOptionsServices (section H2 is moved out by engie-cleanup).
 * One row per tab: tab label (icon + text) | panel cell with flat card content.
 * Card content order: picture, optional "Promo" badge paragraph, linked H3,
 * promo text, description. Each picture starts a new card in the block JS.
 */
function makePicture(document, img) {
  const picture = document.createElement('picture');
  const newImg = document.createElement('img');
  newImg.src = img.getAttribute('src');
  newImg.alt = img.getAttribute('alt') || '';
  picture.append(newImg);
  return picture;
}

function isRealImage(img) {
  const src = img && (img.getAttribute('src') || '');
  return !!src && !src.startsWith('data:') && !src.startsWith('blob:');
}

export default function parse(element, { document }) {
  const cells = [];

  const tabLinks = [...element.querySelectorAll('.c-tabsOptionsServices__nav a.c-tabsOptionsServices__link')];
  const panels = [...element.querySelectorAll('.c-tabsOptionsServices__panel')];

  tabLinks.forEach((link, i) => {
    // Tab label cell
    const labelCell = [];
    const icon = link.querySelector('img');
    if (isRealImage(icon)) labelCell.push(makePicture(document, icon));
    const labelEl = link.querySelector('.c-tabsOptionsServices__label');
    const labelText = (labelEl || link).textContent.trim().replace(/\s+/g, ' ');
    if (labelText) {
      const p = document.createElement('p');
      p.textContent = labelText;
      labelCell.push(p);
    }

    // Pair tab with its panel by href id, fall back to document order
    const targetId = (link.getAttribute('href') || '').replace(/^#/, '');
    let panel = null;
    if (targetId) panel = panels.find((pn) => pn.id === targetId) || null;
    if (!panel) panel = panels[i] || null;

    const panelCell = [];
    if (panel) {
      panel.querySelectorAll('.c-tabsOptionsServicesCard').forEach((card) => {
        const img = card.querySelector('.c-tabsOptionsServicesCard__imgWrapper img, img.c-tabsOptionsServicesCard__img');
        if (isRealImage(img)) panelCell.push(makePicture(document, img));

        const badge = card.querySelector('.c-badge2__label');
        if (badge && badge.textContent.trim()) {
          const p = document.createElement('p');
          p.textContent = badge.textContent.trim();
          panelCell.push(p);
        }

        const title = card.querySelector('.c-tabsOptionsServicesCard__title');
        if (title) {
          const h3 = document.createElement('h3');
          const a = title.querySelector('a[href]');
          if (a) {
            const newA = document.createElement('a');
            newA.href = a.getAttribute('href');
            newA.textContent = a.textContent.trim().replace(/\s+/g, ' ');
            h3.append(newA);
          } else {
            h3.textContent = title.textContent.trim().replace(/\s+/g, ' ');
          }
          panelCell.push(h3);
        }

        card.querySelectorAll('.c-tabsOptionsServicesCard__textPromo, .c-tabsOptionsServicesCard__text').forEach((t) => {
          if (!t.textContent.trim()) return;
          const p = document.createElement('p');
          p.innerHTML = t.innerHTML;
          panelCell.push(p);
        });
      });
    }

    cells.push([labelCell, panelCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'tabs-icon-cards', cells });
  element.replaceWith(block);
}
