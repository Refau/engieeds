import { createOptimizedPicture } from '../../scripts/aem.js';

/**
 * Marks a paragraph holding a single standalone link as a white CTA button,
 * reusing the global `.button-wrapper` / `a.button.secondary` styles.
 * @param {Element} col text column
 */
function decorateCta(col) {
  col.querySelectorAll('p').forEach((p) => {
    const links = p.querySelectorAll('a[href]');
    if (links.length !== 1 || p.classList.contains('button-wrapper')) return;
    const [a] = links;
    if (a.querySelector('img') || p.textContent.trim() !== a.textContent.trim()) return;
    p.classList.add('button-wrapper');
    a.classList.add('button', 'secondary');
  });
}

/**
 * Without an authored heading, every text paragraph before the last one is the
 * banner title (e.g. award title + "Merci, merci, merci !").
 * @param {Element} col text column
 */
function decorateTitle(col) {
  if (col.querySelector('h1, h2, h3, h4, h5, h6')) return;
  const texts = [...col.querySelectorAll('p')]
    .filter((p) => !p.classList.contains('button-wrapper') && p.textContent.trim());
  if (texts.length < 2) return;
  texts.slice(0, -1).forEach((p) => p.classList.add('columns-banner-title'));
}

export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  const cols = [...firstRow.children];
  block.classList.add(`columns-banner-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-banner-row');
    [...row.children].forEach((col) => {
      col.classList.add('columns-banner-col');
      if (col.querySelector('picture') && col.textContent.trim() === '') {
        col.classList.add('columns-banner-img-col');
      } else {
        col.classList.add('columns-banner-text-col');
        decorateCta(col);
        decorateTitle(col);
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '1000' }]));
  });
}
