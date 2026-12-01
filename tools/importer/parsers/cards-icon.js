/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-icon (ENGIE reinsurance list).
 * Source: .c-reinsurance
 * One row per item: icon | heading + description with inline links.
 */
export default function parse(element, { document }) {
  const cells = [];

  element.querySelectorAll('li.c-reinsurance__item').forEach((item) => {
    const iconCell = [];
    const img = item.querySelector('img.c-reinsurance__icon') || item.querySelector(':scope > img');
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      const picture = document.createElement('picture');
      const newImg = document.createElement('img');
      newImg.src = img.getAttribute('src');
      newImg.alt = img.getAttribute('alt') || '';
      picture.append(newImg);
      iconCell.push(picture);
    }

    const textCell = [];
    const title = item.querySelector('.c-reinsurance__itemTitle');
    if (title && title.textContent.trim()) {
      const level = /^H[1-6]$/.test(title.tagName) ? title.tagName.toLowerCase() : 'h3';
      const h = document.createElement(level);
      h.textContent = title.textContent.trim().replace(/\s+/g, ' ');
      textCell.push(h);
    }

    const desc = item.querySelector('.c-reinsurance__itemDesc');
    if (desc) {
      const root = desc.querySelector('.c-wysiwyg') || desc;
      const children = [...root.children].filter((c) => c.textContent.trim());
      if (children.length) {
        children.forEach((c) => textCell.push(c));
      } else if (root.textContent.trim()) {
        const p = document.createElement('p');
        p.innerHTML = root.innerHTML;
        textCell.push(p);
      }
    }

    cells.push([iconCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-icon', cells });
  element.replaceWith(block);
}
