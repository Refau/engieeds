import { toClassName } from '../../scripts/aem.js';

// desktop layout (two header rows + hover megamenus) from 1200px; below is the mobile drawer
const isDesktop = window.matchMedia('(width >= 1200px)');

/**
 * Fetches the nav fragment. Metadata-independent: /content first (local preview),
 * then the site root (DA / Edge Delivery).
 * @returns {Promise<HTMLElement|null>} container holding the nav sections
 */
async function fetchNav() {
  let resp = await fetch('/content/nav.plain.html');
  if (!resp.ok) resp = await fetch('/nav.plain.html');
  if (!resp.ok) return null;
  const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
  // images are referenced relative to the nav document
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

/**
 * Turns a paragraph holding a single (optionally bold/italic) link into a button.
 * @param {Element} p paragraph
 * @returns {Element|null} the decorated link
 */
function toButton(p) {
  const a = p.querySelector('a');
  if (!a) return null;
  const variant = p.querySelector('em') ? 'secondary' : 'primary';
  a.className = `button ${variant}`;
  return a;
}

const panels = [];
// label of the mobile sub-panel back button (UI control, not authored content)
const BACK_LABEL = 'Retour';

function setPanelState(item, toggle, open) {
  item.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  const panel = item.querySelector('.nav-panel');
  // closed panels stay in the layout (faded out) but are removed from focus and AT
  if (panel) panel.inert = !open;
}

function closeAllPanels(except) {
  panels.forEach(({ item, toggle }) => {
    if (item !== except) setPanelState(item, toggle, false);
  });
}

function openPanel(item, toggle) {
  closeAllPanels(item);
  setPanelState(item, toggle, true);
}

/**
 * Builds one megamenu column: a heading + icon link list, or a promo card.
 * @param {Element} li column list item from the fragment
 */
function buildColumn(li) {
  const list = li.querySelector(':scope > ul');
  if (list) {
    const heading = li.querySelector(':scope > p');
    const col = el('div', 'nav-panel-col nav-panel-links');
    if (heading) {
      heading.className = 'nav-panel-heading';
      col.append(heading);
    }
    list.className = 'nav-panel-list';
    list.querySelectorAll('a').forEach((a) => {
      const img = a.querySelector('img');
      const label = el('span', 'nav-panel-label');
      [...a.childNodes].forEach((n) => { if (n !== img) label.append(n); });
      a.textContent = '';
      a.className = 'nav-panel-link';
      a.append(el('span', 'nav-panel-icon', img), label);
    });
    col.append(list);
    return col;
  }

  // promo card: image, optional badge, title link, text
  const card = el('div', 'nav-panel-col nav-promo');
  const paras = [...li.querySelectorAll(':scope > p')];
  const titleP = paras.find((p) => p.querySelector('a'));
  paras.forEach((p) => {
    if (p.querySelector('img')) {
      p.className = 'nav-promo-image';
      // optional second image is the mobile crop
      const imgs = p.querySelectorAll('img');
      if (imgs.length > 1) {
        imgs[0].classList.add('nav-promo-img-desktop');
        imgs[1].classList.add('nav-promo-img-mobile');
      }
    } else if (p === titleP) {
      p.className = 'nav-promo-title';
    } else if (paras.indexOf(p) < paras.indexOf(titleP)) {
      p.className = 'nav-promo-badge';
      card.classList.add(`nav-promo-${toClassName(p.textContent.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))}`);
    } else {
      p.className = 'nav-promo-text';
    }
    card.append(p);
  });
  if (!card.querySelector('.nav-promo-badge')) card.classList.add('nav-promo-info');
  const link = titleP && titleP.querySelector('a');
  if (link) {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      link.click();
    });
  }
  return card;
}

/**
 * Builds a top-level nav item with its megamenu panel.
 * @param {Element} li top-level list item from the fragment
 */
function buildNavItem(li) {
  const item = el('li', 'nav-item');
  const labelP = li.querySelector(':scope > p');
  const subList = li.querySelector(':scope > ul');
  const ctas = [...li.querySelectorAll(':scope > p')].filter((p) => p !== labelP);

  const head = el('div', 'nav-item-head');
  const labelLink = labelP && labelP.querySelector('a');
  // an image next to (not inside) the label link is the icon of the mobile landing link
  const homeIcon = labelLink ? [...labelP.querySelectorAll('img')].find((img) => !labelLink.contains(img)) : null;
  if (homeIcon) homeIcon.remove();
  const title = labelP ? labelP.textContent.trim() : '';
  const toggle = el('button', 'nav-item-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');

  if (labelLink) {
    labelLink.className = 'nav-item-link';
    head.append(labelLink, toggle);
    toggle.setAttribute('aria-label', `Ouvrir ${title}`);
  } else if (labelP) {
    // label without link: the whole label toggles the panel
    toggle.classList.add('nav-item-link');
    [...labelP.childNodes].forEach((n) => toggle.append(n));
    head.append(toggle);
  }
  if (head.querySelector('img')) item.classList.add('nav-item-highlight');
  item.append(head);

  if (subList) {
    item.classList.add('nav-drop');
    const panel = el('div', 'nav-panel');
    // mobile sub-panel header: back button + title (+ landing link)
    const back = el('button', 'nav-panel-back');
    back.type = 'button';
    back.textContent = BACK_LABEL;
    back.addEventListener('click', () => {
      setPanelState(item, toggle, false);
      toggle.focus();
    });
    const panelTitle = el('p', 'nav-panel-title');
    panelTitle.textContent = title;
    const content = el('div', 'nav-panel-content');
    if (labelLink) {
      const home = el('a', 'nav-panel-link nav-panel-home', el('span', 'nav-panel-icon', homeIcon), el('span', 'nav-panel-label', title));
      home.href = labelLink.getAttribute('href');
      content.append(home);
    }
    [...subList.children].forEach((col) => content.append(buildColumn(col)));
    panel.append(el('div', 'nav-panel-backbar', back), panelTitle, content);
    // the footer bar is always shown (empty when the item has no CTAs), as on the source
    const footer = el('div', 'nav-panel-footer');
    ctas.forEach((p) => { const a = toButton(p); if (a) footer.append(a); });
    panel.append(footer);
    panel.inert = true;
    item.append(panel);
    panels.push({ item, toggle });

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      if (item.classList.contains('is-open')) {
        setPanelState(item, toggle, false);
      } else {
        openPanel(item, toggle);
      }
    });
    let leaveTimer;
    item.addEventListener('mouseenter', () => {
      if (!isDesktop.matches) return;
      clearTimeout(leaveTimer);
      openPanel(item, toggle);
    });
    item.addEventListener('mouseleave', () => {
      if (!isDesktop.matches) return;
      leaveTimer = setTimeout(() => setPanelState(item, toggle, false), 150);
    });
  }
  return item;
}

/**
 * Builds the expandable search layer from the search section
 * (icon, placeholder text, link whose href is the form action and text the submit label).
 * @param {Element} section search section from the fragment
 */
function buildSearch(section) {
  const wrap = el('div', 'nav-search');
  const icon = section.querySelector('img');
  const paras = [...section.querySelectorAll('p')];
  const placeholder = paras.find((p) => !p.querySelector('img') && !p.querySelector('a'));
  const action = section.querySelector('a');

  const toggle = el('button', 'nav-search-toggle', icon);
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', icon ? icon.alt : 'Search');

  const form = el('form', 'nav-search-form');
  form.action = action ? action.getAttribute('href') : '/';
  form.method = 'get';
  form.setAttribute('role', 'search');
  const input = el('input', 'nav-search-input');
  input.type = 'search';
  input.name = 'query';
  input.placeholder = placeholder ? placeholder.textContent.trim() : '';
  input.setAttribute('aria-label', input.placeholder);
  const submit = el('button', 'nav-search-submit button primary');
  submit.type = 'submit';
  submit.textContent = action ? action.textContent.trim() : '';
  form.append(el('div', 'nav-search-field', icon ? icon.cloneNode() : null, input), submit);

  const close = el('button', 'nav-search-close');
  close.type = 'button';
  close.setAttribute('aria-label', 'Fermer la recherche');
  const layer = el('div', 'nav-search-layer', el('div', 'nav-search-layer-inner', form, close));

  const setOpen = (open) => {
    wrap.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) {
      closeAllPanels();
      input.focus();
    }
  };
  toggle.addEventListener('click', () => setOpen(!wrap.classList.contains('is-open')));
  close.addEventListener('click', () => setOpen(false));
  wrap.append(toggle, layer);
  return wrap;
}

function toggleMenu(nav, force) {
  const open = force !== undefined ? force : nav.getAttribute('aria-expanded') !== 'true';
  nav.setAttribute('aria-expanded', String(open && !isDesktop.matches));
  const button = nav.querySelector('.nav-hamburger button');
  if (button) button.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  document.body.style.overflowY = open && !isDesktop.matches ? 'hidden' : '';
  if (!open) closeAllPanels();
}

/**
 * loads and decorates the header
 * @param {Element} block The header block element
 */
export default async function decorate(block) {
  const fragment = await fetchNav();
  if (!fragment) return;
  const sections = [...fragment.querySelectorAll(':scope > div')];
  // an optional first section of in-page links (#...) holds the skip links
  const isSkip = (s) => s && s.querySelectorAll('a').length
    && [...s.querySelectorAll('a')].every((a) => a.getAttribute('href').startsWith('#'));
  const skip = isSkip(sections[0]) ? sections.shift() : null;
  const [brand, utility, tools, main, search, banner] = sections;

  const nav = el('nav');
  nav.id = 'nav';
  nav.setAttribute('aria-label', 'Navigation principale');

  if (skip) {
    skip.className = 'nav-skip';
    // point the skip links at the page's main content and footer
    skip.querySelectorAll('a').forEach((a) => {
      const target = a.getAttribute('href').slice(1);
      const node = document.querySelector(target) || document.getElementById(target);
      if (node) {
        if (!node.id) node.id = target;
        a.href = `#${node.id}`;
      }
    });
    nav.append(skip);
  }

  // row 1: utility links, logo, CTAs
  const top = el('div', 'nav-top-inner');
  if (utility) {
    utility.className = 'nav-utility';
    utility.querySelectorAll('a[href^="http"]').forEach((a) => {
      if (new URL(a.href).host !== window.location.host) a.target = '_blank';
    });
    top.append(utility);
  }
  if (brand) {
    brand.className = 'nav-brand';
    top.append(brand);
  }
  if (tools) {
    tools.className = 'nav-tools';
    let logins = 0;
    tools.querySelectorAll('p').forEach((p) => {
      const a = p.querySelector('a');
      if (!a) return;
      if (p.querySelector('strong')) {
        a.className = 'button primary';
        p.className = 'nav-tools-item nav-cta';
      } else {
        // first plain link: desktop login button; a second one: compact mobile variant
        a.className = logins ? 'nav-login-mobile' : 'button secondary nav-login';
        p.className = `nav-tools-item ${logins ? 'nav-tools-mobile' : 'nav-tools-desktop'}`;
        logins += 1;
      }
    });
    top.append(tools);
  }
  const hamburger = el('div', 'nav-hamburger');
  const hamburgerBtn = el('button', '', el('span', 'nav-hamburger-icon'));
  hamburgerBtn.type = 'button';
  hamburgerBtn.setAttribute('aria-controls', 'nav');
  hamburgerBtn.setAttribute('aria-label', 'Ouvrir le menu');
  hamburgerBtn.addEventListener('click', () => toggleMenu(nav));
  hamburger.append(hamburgerBtn);
  top.append(hamburger);

  // row 2: main navigation + search
  const bar = el('div', 'nav-bar-inner');
  if (main) {
    const list = el('ul', 'nav-list');
    const srcList = main.querySelector('ul');
    if (srcList) [...srcList.children].forEach((li) => list.append(buildNavItem(li)));
    const items = list.querySelectorAll(':scope > .nav-item');
    if (items.length) items[items.length - 1].classList.add('nav-item-last');
    // the search sits at the end of the menu list, as on the source
    if (search) list.append(el('li', 'nav-search-item', buildSearch(search)));
    bar.append(el('div', 'nav-sections', list));
  } else if (search) {
    bar.append(buildSearch(search));
  }

  nav.append(el('div', 'nav-top', top), el('div', 'nav-bar', bar));

  // row 3: promo banner
  if (banner) {
    banner.className = 'nav-banner';
    nav.append(banner);
  }

  window.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeAllPanels();
    nav.querySelector('.nav-search')?.classList.remove('is-open');
    if (!isDesktop.matches) toggleMenu(nav, false);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target)) {
      closeAllPanels();
      nav.querySelector('.nav-search')?.classList.remove('is-open');
    }
  });

  // mobile: the CTA and the utility links move into the drawer
  const cta = tools ? tools.querySelector('.nav-cta') : null;
  const placeResponsive = () => {
    if (isDesktop.matches) {
      if (cta) tools.prepend(cta);
      if (utility) top.prepend(utility);
    } else {
      if (cta) bar.prepend(cta);
      if (utility) bar.append(utility);
    }
  };
  placeResponsive();

  // reset state when crossing the desktop/mobile breakpoint
  isDesktop.addEventListener('change', () => {
    closeAllPanels();
    toggleMenu(nav, false);
    nav.querySelector('.nav-search')?.classList.remove('is-open');
    placeResponsive();
  });
  nav.setAttribute('aria-expanded', 'false');

  block.textContent = '';
  block.append(el('div', 'nav-wrapper', nav));
}
