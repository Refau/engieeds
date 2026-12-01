/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero-promo-box (ENGIE homepage hero).
 * Source: .c-headerHomepage
 * Row 1: background picture
 * Row 2: single cell -> H1, promo H2, date badge (short p), description, CTA link,
 *        then trust indicators (rating "4,5/5", ESCDA badge image).
 * Decorative inline SVGs (exported as data: URIs) are skipped.
 */
function isRealImage(img) {
  const src = img && (img.getAttribute('src') || '');
  // The importer turns inline SVG data URIs into blob: URLs before parsing; both are decorative.
  return src && !src.startsWith('data:') && !src.startsWith('blob:');
}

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

  // Row 1: background image
  const bgImg = element.querySelector('.c-headerHomepage__imgWrapper img, .c-headerHomepage__picture img');
  if (bgImg && isRealImage(bgImg)) {
    cells.push([makePicture(document, bgImg)]);
  }

  // Row 2: content cell
  const content = [];

  const h1 = element.querySelector('h1');
  if (h1) {
    const heading = document.createElement('h1');
    heading.innerHTML = h1.innerHTML;
    content.push(heading);
  }

  const promoBox = element.querySelector('.c-headerHomepage__promoBox');
  if (promoBox) {
    const promoTitle = promoBox.querySelector('h2, .c-headerHomepage__promoTitle');
    if (promoTitle) {
      const h2 = document.createElement('h2');
      h2.innerHTML = promoTitle.innerHTML;
      content.push(h2);
    }

    const badge = promoBox.querySelector('.c-badge2__label');
    if (badge && badge.textContent.trim()) {
      const p = document.createElement('p');
      p.textContent = badge.textContent.trim();
      content.push(p);
    }

    const promoText = promoBox.querySelector('.c-promoBox__text');
    if (promoText && promoText.textContent.trim()) {
      const paras = promoText.querySelectorAll('p');
      if (paras.length) {
        paras.forEach((para) => content.push(para));
      } else {
        const p = document.createElement('p');
        p.innerHTML = promoText.innerHTML;
        content.push(p);
      }
    }

    const desc = promoBox.querySelector('.c-headerHomepage__promoDesc');
    if (desc && desc.textContent.trim()) {
      const p = document.createElement('p');
      p.innerHTML = desc.innerHTML;
      content.push(p);
    }

    const ctaLinks = promoBox.querySelectorAll('.c-headerHomepage__promoCta a[href]');
    ctaLinks.forEach((a) => {
      const link = document.createElement('a');
      link.href = a.getAttribute('href');
      link.textContent = a.textContent.trim().replace(/\s+/g, ' ');
      const p = document.createElement('p');
      p.append(link);
      content.push(p);
    });
  }

  // Trust indicators: rating + badge images
  const trust = element.querySelector('.c-headerHomepage__reviews, .c-trustIndicator');
  if (trust) {
    const note = trust.querySelector('.c-rating2__note');
    if (note) {
      const hidden = note.querySelector('.u-visibilityHidden');
      let text = note.textContent;
      if (hidden) text = text.replace(hidden.textContent, '');
      text = text.replace(/\s+/g, '').trim();
      if (text) {
        const p = document.createElement('p');
        p.textContent = text;
        content.push(p);
      }
    }
    trust.querySelectorAll('img').forEach((img) => {
      if (img.closest('.c-rating2')) return;
      if (!isRealImage(img)) return;
      const p = document.createElement('p');
      p.append(makePicture(document, img));
      content.push(p);
    });
  }

  cells.push([content]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-promo-box', cells });
  element.replaceWith(block);
}
