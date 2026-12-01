/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards-highlight (ENGIE quick access cards).
 * Source: .c-quickAccess2__cards
 * One row per card: image | optional "Promo" badge, linked H3, description, promo text.
 */
export default function parse(element, { document }) {
  const cells = [];

  element.querySelectorAll('article.c-quickAccess2Card').forEach((card) => {
    const imageCell = [];
    const img = card.querySelector('.c-quickAccess2Card__imgWrapper img, img.c-quickAccess2Card__img');
    if (img && img.getAttribute('src') && !img.getAttribute('src').startsWith('data:')) {
      const picture = document.createElement('picture');
      const newImg = document.createElement('img');
      newImg.src = img.getAttribute('src');
      newImg.alt = img.getAttribute('alt') || '';
      picture.append(newImg);
      imageCell.push(picture);
    }

    const textCell = [];
    const badge = card.querySelector('.c-badge2__label');
    if (badge && badge.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = badge.textContent.trim();
      textCell.push(p);
    }

    const title = card.querySelector('.c-quickAccess2Card__title');
    if (title) {
      const h3 = document.createElement('h3');
      const a = title.querySelector('a[href]');
      const text = title.textContent.trim().replace(/\s+/g, ' ');
      if (a) {
        const newA = document.createElement('a');
        newA.href = a.getAttribute('href');
        newA.textContent = text;
        h3.append(newA);
      } else {
        h3.textContent = text;
      }
      textCell.push(h3);
    }

    card.querySelectorAll('.c-quickAccess2Card__desc, .c-quickAccess2Card__promo').forEach((t) => {
      if (!t.textContent.trim()) return;
      const p = document.createElement('p');
      p.innerHTML = t.innerHTML;
      // unwrap stray italics around punctuation / zero-width spaces
      p.querySelectorAll('i, em').forEach((it) => {
        const txt = it.textContent.replace(/[​-‍﻿]/g, '');
        if (!/[A-Za-zÀ-ÿ0-9]/.test(txt)) it.replaceWith(document.createTextNode(txt));
      });
      textCell.push(p);
    });

    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-highlight', cells });
  element.replaceWith(block);
}
