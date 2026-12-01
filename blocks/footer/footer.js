/**
 * Fetches the footer fragment. Metadata-independent: /content first (local preview),
 * then the site root (DA / Edge Delivery).
 * @returns {Promise<HTMLElement|null>} body holding the footer sections
 */
async function fetchFooter() {
  let resp = await fetch('/content/footer.plain.html');
  if (!resp.ok) resp = await fetch('/footer.plain.html');
  if (!resp.ok) return null;
  const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
  // images are referenced relative to the footer document
  doc.querySelectorAll('img[src]').forEach((img) => {
    img.src = new URL(img.getAttribute('src'), resp.url).href;
  });
  return doc.body;
}

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  children.filter(Boolean).forEach((c) => node.append(c));
  return node;
}

const isIconList = (ul) => {
  const links = [...ul.querySelectorAll('a')];
  return links.length > 0 && links.every((a) => a.querySelector('img') && !a.textContent.trim());
};

/**
 * Icon lists are square icons (social networks) or wide badges (app stores):
 * decided from the image proportions once loaded.
 * @param {Element} ul icon list
 */
async function classifyIconList(ul) {
  const img = ul.querySelector('img');
  try {
    await img.decode();
  } catch { /* use fallback below */ }
  const ratio = img.naturalWidth && img.naturalHeight ? img.naturalWidth / img.naturalHeight : 1;
  ul.classList.add(ratio > 1.5 ? 'footer-badges' : 'footer-social');
}

/**
 * Sorts the flat fragment sections into the footer bands:
 * brand (logo + tagline), link columns (heading + list), legal links (list only), legal text.
 * @param {Element[]} sections top-level sections of the fragment
 */
function buildBands(sections) {
  const brand = el('div', 'footer-brand');
  const nav = el('nav', 'footer-nav');
  nav.setAttribute('aria-label', 'Navigation dans le pied du site');
  const legalLinks = el('div', 'footer-legal-links');
  const legal = el('div', 'footer-legal');

  sections.forEach((section, i) => {
    const hasHeading = !!section.querySelector('h1, h2, h3, h4, h5, h6');
    const lists = section.querySelectorAll('ul');
    if (hasHeading) {
      section.className = 'footer-col';
      section.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach((h, n) => {
        h.classList.add('footer-title');
        // later headings in a column start a new group (spacing without sibling selectors)
        if (n > 0) h.classList.add('footer-title-group');
      });
      lists.forEach((ul) => {
        if (isIconList(ul)) ul.classList.add('footer-icons');
        else ul.classList.add('footer-links');
      });
      nav.append(section);
    } else if (lists.length) {
      section.className = 'footer-legal-links-inner';
      legalLinks.append(section);
    } else if (i === 0 && section.querySelector('img')) {
      section.className = 'footer-brand-inner';
      brand.append(section);
    } else {
      section.className = 'footer-legal-inner';
      legal.append(section);
    }
  });
  return [brand, nav, legalLinks, legal].filter((band) => band.children.length);
}

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  const fragment = await fetchFooter();
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > div')];
  block.textContent = '';
  block.append(...buildBands(sections));
  // images only load once in the page, so icon lists are classified after insertion
  block.querySelectorAll('.footer-icons').forEach((ul) => classifyIconList(ul));
}
