/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-banner (ENGIE award / event banner).
 * Source: .c-eventBanner3
 * One row, two columns: image | award text, description, CTA link.
 */
export default function parse(element, { document }) {
  const cells = [];
  const cards = element.querySelectorAll('.c-eventBanner3Card');
  const items = cards.length ? [...cards] : [element];

  items.forEach((card) => {
    const imageCell = [];
    const img = card.querySelector('.c-eventBanner3Card__canva img, img.c-eventBanner3Card__img');
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      const picture = document.createElement('picture');
      const newImg = document.createElement('img');
      newImg.src = img.getAttribute('src');
      newImg.alt = img.getAttribute('alt') || '';
      picture.append(newImg);
      imageCell.push(picture);
    }

    const textCell = [];
    const title = card.querySelector('.c-eventBanner3Card__title');
    if (title) {
      const paras = title.querySelectorAll('p');
      if (paras.length) {
        paras.forEach((p) => { if (p.textContent.trim()) textCell.push(p); });
      } else if (title.textContent.trim()) {
        const p = document.createElement('p');
        p.innerHTML = title.innerHTML;
        textCell.push(p);
      }
    }

    const desc = card.querySelector('.c-eventBanner3Card__desc');
    if (desc) {
      const paras = desc.querySelectorAll('p');
      if (paras.length) {
        paras.forEach((p) => { if (p.textContent.trim()) textCell.push(p); });
      } else if (desc.textContent.trim()) {
        const p = document.createElement('p');
        p.innerHTML = desc.innerHTML;
        textCell.push(p);
      }
    }

    card.querySelectorAll('.c-btnWrapper a[href]').forEach((a) => {
      const link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = a.textContent.trim().replace(/\s+/g, ' ');
      const p = document.createElement('p');
      p.append(link);
      textCell.push(p);
    });

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-banner', cells });
  element.replaceWith(block);
}
