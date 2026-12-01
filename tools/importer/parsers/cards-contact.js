/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-contact (ENGIE contact entry tiles).
 * Source: ul.c-contact5Entry__content
 * One row per tile: image/icon | title, text, link.
 * Tiles rendered as <button> (JS actions, no href) keep title + text only;
 * tiles rendered as <a href> link the title.
 */
function makePicture(document, img) {
  const picture = document.createElement('picture');
  const newImg = document.createElement('img');
  newImg.src = img.getAttribute('src');
  newImg.alt = img.getAttribute('alt') || '';
  picture.append(newImg);
  return picture;
}

export default function parse(element, { document }) {
  const cells = [];

  element.querySelectorAll(':scope > li').forEach((item) => {
    const card = item.querySelector('.c-contactCard5') || item;

    // Column 1: image
    const imageCell = [];
    const img = card.querySelector('.c-contactCard5__canva img, img.c-contactCard5__img');
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      imageCell.push(makePicture(document, img));
    }

    // Column 2: title, text, link
    const textCell = [];
    const titleEl = card.querySelector('.c-contactCard5__title');
    const titleText = titleEl ? titleEl.textContent.trim().replace(/\s+/g, ' ') : '';
    const href = card.tagName === 'A' ? card.getAttribute('href') : (card.querySelector('a[href]') || {}).getAttribute?.('href');

    if (titleText) {
      const h3 = document.createElement('h3');
      if (href) {
        const a = document.createElement('a');
        a.href = href;
        a.textContent = titleText;
        h3.append(a);
      } else {
        h3.textContent = titleText;
      }
      textCell.push(h3);
    }

    const textEl = card.querySelector('.c-contactCard5__text');
    if (textEl && textEl.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = textEl.textContent.trim().replace(/\s+/g, ' ');
      textCell.push(p);
    }

    if (imageCell.length || textCell.length) {
      cells.push([imageCell, textCell]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-contact', cells });
  element.replaceWith(block);
}
