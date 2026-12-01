import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const firstRow = block.firstElementChild;
  if (!firstRow) return;
  const cols = [...firstRow.children];
  block.classList.add(`columns-info-${cols.length}-cols`);

  [...block.children].forEach((row) => {
    row.classList.add('columns-info-row');
    [...row.children].forEach((col) => {
      col.classList.add('columns-info-col');
      if (col.querySelector('picture') && col.textContent.trim() === '') {
        col.classList.add('columns-info-img-col');
        return;
      }
      // a leading picture-only element in a text column is the notice icon
      const first = col.firstElementChild;
      if (first && first !== col.lastElementChild && first.querySelector('picture')
        && first.textContent.trim() === '') {
        first.classList.add('columns-info-icon');
        col.classList.add('columns-info-has-icon');
      }
    });
  });

  block.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
}
