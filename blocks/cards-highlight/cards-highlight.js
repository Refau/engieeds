import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const ul = document.createElement('ul');
  ul.className = 'cards-highlight-list';
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    li.className = 'cards-highlight-card';
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture') && div.textContent.trim() === '') {
        div.className = 'cards-highlight-card-image';
      } else {
        div.className = 'cards-highlight-card-body';
      }
    });
    // drop empty cells authors leave behind
    [...li.children].forEach((div) => {
      if (!div.children.length && !div.textContent.trim()) div.remove();
    });
    // short, link-free paragraph before the heading is a badge (e.g. "Promo")
    const body = li.querySelector('.cards-highlight-card-body');
    const heading = body?.querySelector('h2, h3, h4, h5, h6');
    if (heading) {
      let prev = heading.previousElementSibling;
      while (prev) {
        if (prev.tagName === 'P' && !prev.querySelector('a, picture') && prev.textContent.trim().length <= 20) {
          prev.classList.add('cards-highlight-card-badge');
        }
        prev = prev.previousElementSibling;
      }
      // the first paragraph after the heading is the description;
      // any further paragraphs are highlighted promo notes (e.g. "Et 2 mois ... offerts !")
      const siblings = [...body.children];
      const headingIdx = siblings.findIndex((el) => el.contains(heading));
      const after = siblings.slice(headingIdx + 1)
        .map((el) => (el.tagName === 'P' ? el : el.querySelector(':scope > p')))
        .filter((el) => el && !el.classList.contains('cards-highlight-card-badge'));
      after.forEach((p, i) => p.classList.add(i === 0 ? 'cards-highlight-card-desc' : 'cards-highlight-card-promo'));
    }
    // a card with a single link becomes fully clickable (stretched link)
    const links = li.querySelectorAll('a[href]');
    if (links.length === 1) {
      li.classList.add('cards-highlight-linked');
      links[0].classList.add('cards-highlight-link');
    }
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const url = new URL(img.src, window.location.href);
    if (url.origin !== window.location.origin || /\.svg$/i.test(url.pathname)) return;
    img.closest('picture').replaceWith(createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]));
  });
  block.replaceChildren(ul);
}
