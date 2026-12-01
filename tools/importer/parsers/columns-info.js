/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns-info (ENGIE two info notices side by side).
 * Source: .c-column
 * One row, one column per .c-column__col: optional leading info icon,
 * bold title, text with links.
 */
export default function parse(element, { document }) {
  const row = [];

  element.querySelectorAll(':scope > .c-column__col').forEach((col) => {
    const cell = [];
    const info = col.querySelector('.c-infoBlock4') || col;

    // leading info icon: only when it is a real asset. The ENGIE info icon is an
    // inline SVG (exported as data: URI -> blob: URL on import), so it is skipped.
    const icon = info.querySelector('.c-infoBlock4__content > img, img.c-infoBlock4__icon');
    if (icon && icon.getAttribute('src') && !/^(data|blob):/.test(icon.getAttribute('src'))) {
      const picture = document.createElement('picture');
      const img = document.createElement('img');
      img.src = icon.getAttribute('src');
      img.alt = icon.getAttribute('alt') || '';
      picture.append(img);
      const p = document.createElement('p');
      p.append(picture);
      cell.push(p);
    }

    const title = info.querySelector('.c-infoBlock4__title');
    if (title && title.textContent.trim()) {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = title.textContent.trim().replace(/\s+/g, ' ');
      p.append(strong);
      cell.push(p);
    }

    const body = info.querySelector('.c-infoBlock4__body .c-wysiwyg') || info.querySelector('.c-wysiwyg');
    if (body) {
      [...body.children].forEach((child) => {
        if (child.textContent.trim()) cell.push(child);
      });
    }

    row.push(cell);
  });

  const cells = row.length ? [row] : [];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-info', cells });
  element.replaceWith(block);
}
