/*
 * Souscription — single-page prototype of the ENGIE subscription funnel (tel4).
 *
 * Authoring:
 *  - this block: the step-1 card (rows Titre, Accroche, Image, Parrainage, Bouton);
 *  - every other panel/step is a page section with Section Metadata "Étape | <step>"
 *    (Énergies, Client, Date, Adresse, Offre, Options, Coordonnées, Relevés, Paiement,
 *    Mandat, Confirmation), optionally "Situation | Emménagement / Changement de fournisseur".
 *    Its content is free (text, images, any block). A "[formulaire]" paragraph marks where
 *    the step's form is shown (default: after the content). Offers and options are the rows
 *    of the Souscription Offres / Souscription Options blocks.
 *
 * The step sections are taken out of the page flow and shown one at a time (hash routing:
 * #offre, #options, ...). Answers stay in memory only: no service is called, nothing is sent.
 */
import {
  STEPS, TEXTS, FALLBACK_TITLES, SAMPLE_ADDRESSES,
} from './souscription-config.js';

const ICONS = new URL('./icons/', import.meta.url).href;
const T = TEXTS;
let uid = 0;

/* ---------- helpers ---------- */
function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => {
    if (v === null || v === undefined || v === false) return;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  });
  children.flat().filter((c) => c !== null && c !== undefined && c !== false).forEach((c) => {
    el.append(typeof c === 'string' ? document.createTextNode(c) : c);
  });
  return el;
}

const nextId = (p) => { uid += 1; return `souscription-${p}-${uid}`; };
const icon = (name, cls = 'souscription-icon') => h('img', {
  class: cls, src: `${ICONS}${name}.svg`, alt: '', width: 24, height: 24, loading: 'lazy',
});
const fmt = (s, vars) => s.replace(/\{\s*(\w+)\s*\}/g, (m, k) => (vars[k] ?? m));
const euros = (n) => `${n.toFixed(2).replace('.', ',').replace(',00', '')} €`;
const longDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

function button(label, attrs = {}, variant = 'primary') {
  return h('button', { type: 'button', class: `button ${variant}`, ...attrs }, label);
}

function errorLine() {
  return h('p', { class: 'souscription-error', 'aria-live': 'polite' });
}

function field({
  label, type = 'text', name, value = '', placeholder, required, autocomplete, inputmode, maxlength, disabled,
}) {
  const id = nextId(name);
  const errId = `${id}-error`;
  const input = h('input', {
    id, type, name, value, placeholder, required, autocomplete, inputmode, maxlength, disabled, 'aria-describedby': errId,
  });
  const error = h('p', { class: 'souscription-error', id: errId, 'aria-live': 'polite' });
  return {
    el: h('div', { class: 'souscription-field' }, h('label', { for: id, html: label + (required ? ' *' : '') }), input, error),
    input,
    setError(msg) {
      error.textContent = msg || '';
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    },
  };
}

function choice({
  type = 'radio', name, value, label, checked, iconName, cls = '',
}) {
  const id = nextId(name);
  return h(
    'div',
    { class: `souscription-choice ${cls}` },
    h('input', {
      type, id, name, value, checked,
    }),
    h('label', { for: id }, iconName ? icon(iconName, 'souscription-choice-icon') : null, h('span', { html: label })),
  );
}

function info(html, iconName = 'info') {
  return h('div', { class: 'souscription-info' }, icon(iconName), h('p', { html }));
}

/* ---------- state (memory only) ---------- */
function initialState() {
  return {
    energies: [],
    client: null,
    situation: null,
    date: null,
    address: null,
    addressMode: null,
    promo: '',
    promoOk: false,
    layer: null,
    offerId: null,
    options: [],
    coords: {},
    releves: {},
    payDay: null,
    mandateSigned: false,
    reached: 0,
  };
}
let state = initialState();

const projetDone = () => state.energies.length && state.situation && state.date && state.address;
const energiesKey = () => (state.energies.length === 2 ? 'both' : state.energies[0]);
const SITUATION_SLUG = { EMDM: 'emmenagement', CHF: 'changement-de-fournisseur' };

/* ---------- authored content ---------- */
function readCard(block) {
  const cfg = {};
  [...block.children].forEach((row) => {
    const [k, v] = row.children;
    if (k && v) cfg[k.textContent.trim().toLowerCase()] = v;
  });
  return {
    title: cfg.titre?.textContent.trim() || 'Commençons par trouver l’offre qu’il vous faut',
    hook: cfg.accroche?.querySelector('h1, h2, h3')?.textContent.trim() || cfg.accroche?.textContent.trim() || '',
    image: cfg.image?.querySelector('picture, img') || null,
    promoImage: cfg.parrainage?.querySelector('picture, img') || null,
    promoLabel: [...(cfg.parrainage?.querySelectorAll('p') || [])].find((p) => !p.querySelector('picture, img'))?.innerHTML
      || 'Code parrainage (facultatif, à saisir en majuscules)',
    cta: cfg.bouton?.textContent.trim() || 'Je poursuis ma demande !',
  };
}

const parseEnergies = (v) => {
  const t = v.toLowerCase();
  const out = [];
  if (/lec/.test(t)) out.push('elec');
  if (/gaz/.test(t)) out.push('gaz');
  return out.length ? out : ['elec'];
};
const parsePrice = (v) => Number.parseFloat(String(v).replace(',', '.').replace(/[^\d.]/g, '')) || 0;

/* rows of a Souscription Offres / Options block (the column-names row is skipped) */
function readItems(table, withBadge) {
  if (!table) return [];
  return [...table.children].map((row) => [...row.children]).filter((cells) => {
    const first = cells[0]?.textContent.trim().toLowerCase();
    return first && first !== 'nom';
  }).map((cells) => {
    const text = (i) => (cells[i] ? cells[i].textContent.trim() : '');
    const name = text(0);
    return {
      id: slug(name),
      name,
      energies: parseEnergies(text(1)),
      price: parsePrice(text(2)),
      badge: withBadge ? text(3) : '',
      desc: cells[withBadge ? 4 : 3]?.innerHTML || '',
    };
  });
}

/* ---------- step sections ---------- */
const store = {
  el: null, sections: [], offers: [], options: [],
};

function collectSections(block) {
  const main = block.closest('main') || document;
  store.el = h('div', { class: 'souscription-store', hidden: true });
  block.append(store.el);
  main.querySelectorAll(':scope > .section[data-etape]').forEach((section) => {
    store.sections.push({ etape: section.dataset.etape, situation: section.dataset.situation || '', el: section });
    store.el.append(section);
  });
  const offersSection = store.sections.find((s) => s.etape === 'offre');
  const optionsSection = store.sections.find((s) => s.etape === 'options');
  store.offers = readItems(offersSection?.el.querySelector('.souscription-offres'), true);
  store.options = readItems(optionsSection?.el.querySelector('.souscription-options'), false);
}

function sectionFor(etape) {
  const all = store.sections.filter((s) => s.etape === etape);
  const wanted = SITUATION_SLUG[state.situation];
  return (all.find((s) => s.situation && s.situation === wanted)
    || all.find((s) => !s.situation) || all[0] || null);
}

/* move every displayed section back to the (hidden) store and drop the generated widgets */
function unmountSections() {
  store.sections.forEach(({ el }) => {
    el.querySelectorAll('.souscription-widget').forEach((w) => w.remove());
    el.querySelectorAll('[data-souscription-hidden]').forEach((n) => {
      n.hidden = false;
      n.removeAttribute('data-souscription-hidden');
    });
    if (el.parentElement !== store.el) store.el.append(el);
  });
}

const hideNode = (n) => { n.hidden = true; n.setAttribute('data-souscription-hidden', ''); };

/*
 * Authored content of a step + its widget. The widget goes at the "[formulaire]" marker,
 * or in place of an anchor block (offers/options table), else after the content.
 * Placeholders {prenom} / {date} are filled in a copy of the section.
 */
function stepContent(etape, widget, { anchor, vars } = {}) {
  const entry = sectionFor(etape);
  const box = h('div', { class: 'souscription-step-content' });
  const w = widget ? h('div', { class: 'souscription-widget' }, widget) : null;
  if (!entry) {
    box.append(h('h2', { class: 'souscription-step-title', tabindex: '-1' }, fmt(FALLBACK_TITLES[etape] || '', vars || {})));
    if (w) box.append(w);
    return box;
  }
  let { el } = entry;
  if (vars) {
    el = el.cloneNode(true);
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      node.nodeValue = fmt(node.nodeValue, vars);
    }
  }
  el.style.display = '';
  const heading = el.querySelector('h1, h2');
  if (heading) {
    heading.classList.add('souscription-step-title');
    heading.setAttribute('tabindex', '-1');
  }
  if (w) {
    const marker = [...el.querySelectorAll('p')].find((p) => /^\[\s*formulaire\s*\]$/i.test(p.textContent.trim()));
    const anchorBlock = anchor ? el.querySelector(anchor) : null;
    if (marker) {
      marker.after(w);
      hideNode(marker);
    } else if (anchorBlock) {
      const wrapper = anchorBlock.parentElement?.classList.contains(`${anchor.slice(1)}-wrapper`)
        ? anchorBlock.parentElement : anchorBlock;
      wrapper.after(w);
      hideNode(wrapper);
    } else {
      (el.lastElementChild || el).append(w);
    }
  }
  box.append(el);
  return box;
}

/* ---------- step 1: projet ---------- */
const QUESTIONS = ['energies', 'situation', 'date', 'adresse'];
const LAYER_OF = {
  energies: 'energies', situation: 'client', date: 'date', adresse: 'adresse',
};

function answerOf(q) {
  if (q === 'energies') return state.energies.length ? T.energies.answers[energiesKey()] : null;
  if (q === 'situation') return state.situation ? T.situation[state.situation] : null;
  if (q === 'date') return state.date ? longDate(state.date) : null;
  if (q === 'adresse') return state.address ? state.address.label : null;
  return null;
}

function energiesWidget({ rerender }) {
  const err = errorLine();
  const group = h(
    'div',
    { class: 'souscription-cards', role: 'group', 'aria-label': T.questions.energies },
    choice({
      type: 'checkbox', name: 'energie', value: 'elec', label: T.energies.elec, checked: state.energies.includes('elec'), iconName: 'electricite', cls: 'souscription-choice-card',
    }),
    choice({
      type: 'checkbox', name: 'energie', value: 'gaz', label: T.energies.gaz, checked: state.energies.includes('gaz'), iconName: 'gaz', cls: 'souscription-choice-card',
    }),
  );
  return [group, err, button(T.validate, {
    class: 'button primary souscription-submit',
    onclick: () => {
      const values = [...group.querySelectorAll('input:checked')].map((i) => i.value);
      if (!values.length) { err.textContent = T.energies.error; return; }
      state.energies = values;
      state.offerId = null;
      state.options = [];
      state.layer = state.situation ? null : 'client';
      rerender();
    },
  })];
}

function clientWidget({ rerender }) {
  const clientGroup = h(
    'fieldset',
    { class: 'souscription-radios' },
    h('legend', { class: 'souscription-visually-hidden' }, T.questions.situation),
    choice({
      name: 'client', value: 'oui', label: T.client.yes, checked: state.client === true,
    }),
    choice({
      name: 'client', value: 'non', label: T.client.no, checked: state.client === false,
    }),
  );
  clientGroup.addEventListener('change', (e) => { state.client = e.target.value === 'oui'; rerender(); });
  const parts = [clientGroup];
  if (state.client === true) {
    parts.push(info(T.client.yesInfo), h('p', { class: 'souscription-actions' }, h('a', { class: 'button primary', href: T.client.yesHref }, T.client.yesLink)));
  } else if (state.client === false) {
    const err = errorLine();
    const sitGroup = h(
      'fieldset',
      { class: 'souscription-radios' },
      h('legend', { class: 'souscription-layer-subtitle' }, T.situation.title),
      choice({
        name: 'situation', value: 'EMDM', label: T.situation.EMDM, checked: state.situation === 'EMDM',
      }),
      choice({
        name: 'situation', value: 'CHF', label: T.situation.CHF, checked: state.situation === 'CHF',
      }),
    );
    parts.push(sitGroup, err, button(T.validate, {
      class: 'button primary souscription-submit',
      onclick: () => {
        const v = sitGroup.querySelector('input:checked');
        if (!v) { err.textContent = T.situation.error; return; }
        if (state.situation !== v.value) state.address = null;
        state.situation = v.value;
        state.layer = state.date ? null : 'date';
        rerender();
      },
    }));
  }
  return parts;
}

function dateWidget({ rerender }) {
  const P = T.date;
  const min = new Date(); min.setHours(0, 0, 0, 0); min.setDate(min.getDate() + 1);
  const max = new Date(min); max.setMonth(max.getMonth() + 6);
  const err = errorLine();
  let view = new Date((state.date || min).getFullYear(), (state.date || min).getMonth(), 1);
  let selected = state.date;
  const wrap = h('div', { class: 'souscription-calendar' });

  const draw = () => {
    wrap.textContent = '';
    const monthLabel = view.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    const grid = h('div', { class: 'souscription-calendar-grid', role: 'group', 'aria-label': monthLabel });
    ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].forEach((d) => grid.append(h('span', { class: 'souscription-calendar-dow', 'aria-hidden': 'true' }, d)));
    const offset = (view.getDay() + 6) % 7;
    for (let i = 0; i < offset; i += 1) grid.append(h('span'));
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const dayOf = (i) => new Date(view.getFullYear(), view.getMonth(), i + 1);
    const dates = Array.from({ length: days }, (_, i) => dayOf(i));
    dates.forEach((date) => {
      const isSel = selected && date.getTime() === selected.getTime();
      grid.append(h('button', {
        type: 'button',
        class: `souscription-day${isSel ? ' is-selected' : ''}`,
        disabled: date < min || date > max,
        'aria-pressed': isSel ? 'true' : 'false',
        'aria-label': date.toLocaleDateString('fr-FR', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        }),
        onclick: () => { selected = date; err.textContent = ''; draw(); },
      }, String(date.getDate())));
    });
    const nav = (dir, label, disabled) => h('button', {
      type: 'button',
      class: `souscription-calendar-nav ${dir < 0 ? 'prev' : 'next'}`,
      'aria-label': label,
      disabled,
      onclick: () => { view = new Date(view.getFullYear(), view.getMonth() + dir, 1); draw(); },
    });
    wrap.append(
      h(
        'div',
        { class: 'souscription-calendar-head' },
        nav(-1, P.prev, view <= new Date(min.getFullYear(), min.getMonth(), 1)),
        h('p', { class: 'souscription-calendar-month', 'aria-live': 'polite' }, monthLabel),
        nav(1, P.next, view >= new Date(max.getFullYear(), max.getMonth(), 1)),
      ),
      grid,
      err,
      button(T.validate, {
        class: 'button primary souscription-submit',
        onclick: () => {
          if (!selected) { err.textContent = P.error; return; }
          state.date = selected;
          state.layer = state.address ? null : 'adresse';
          rerender();
        },
      }),
    );
  };
  draw();
  return wrap;
}

function addressWidget({ rerender }) {
  const P = T.adresse;
  const mode = state.addressMode || state.address?.mode || null;
  const modes = h(
    'fieldset',
    { class: 'souscription-radios' },
    h('legend', { class: 'souscription-visually-hidden' }, T.questions.adresse),
    choice({
      name: 'adresse', value: 'manual', label: P.manual, checked: mode === 'manual',
    }),
    choice({
      name: 'adresse', value: 'auto', label: P.auto, checked: mode === 'auto',
    }),
  );
  modes.addEventListener('change', (e) => { state.addressMode = e.target.value; rerender(); });
  const out = [modes];
  if (!mode) return out;

  if (mode === 'manual') {
    const addr = field({
      label: P.addressLabel, name: 'adresseSaisie', placeholder: P.addressPlaceholder, value: state.address?.mode === 'manual' ? state.address.label : '', required: true, autocomplete: 'off',
    });
    const listId = nextId('suggestions');
    const list = h('ul', {
      class: 'souscription-suggestions', id: listId, role: 'listbox', hidden: true, 'aria-label': P.suggestionsHelp,
    });
    addr.input.setAttribute('role', 'combobox');
    addr.input.setAttribute('aria-autocomplete', 'list');
    addr.input.setAttribute('aria-expanded', 'false');
    addr.input.setAttribute('aria-controls', listId);
    let active = -1;
    const close = () => { list.hidden = true; addr.input.setAttribute('aria-expanded', 'false'); active = -1; };
    const pick = (v) => { addr.input.value = v; close(); addr.setError(''); };
    addr.input.addEventListener('input', () => {
      const q = addr.input.value.trim().toLowerCase();
      list.textContent = '';
      if (q.length < 2) { close(); return; }
      const hits = SAMPLE_ADDRESSES.filter((a) => a.toLowerCase().includes(q)).slice(0, 5);
      if (!hits.length) list.append(h('li', { class: 'souscription-suggestion-empty', role: 'option', 'aria-disabled': 'true' }, P.noResult));
      hits.forEach((a, i) => list.append(h('li', {
        role: 'option', id: `${listId}-${i}`, class: 'souscription-suggestion', onmousedown: (e) => { e.preventDefault(); pick(a); },
      }, icon('adresse-pin'), a)));
      list.hidden = false;
      addr.input.setAttribute('aria-expanded', 'true');
    });
    addr.input.addEventListener('blur', close);
    addr.input.addEventListener('keydown', (e) => {
      const opts = [...list.querySelectorAll('.souscription-suggestion')];
      if (!opts.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
        opts.forEach((o, i) => o.classList.toggle('is-active', i === active));
        addr.input.setAttribute('aria-activedescendant', opts[active].id);
      } else if (e.key === 'Enter' && active >= 0) {
        e.preventDefault();
        pick(opts[active].textContent);
      } else if (e.key === 'Escape') close();
    });
    addr.el.append(list);
    const occupant = field({
      label: P.occupantLabel, name: 'occupant', placeholder: P.occupantPlaceholder, value: state.address?.occupant || '', autocomplete: 'off',
    });
    out.push(addr.el, occupant.el, button(P.submit, {
      class: 'button primary souscription-submit',
      onclick: () => {
        const v = addr.input.value.trim();
        if (!/\d{5}/.test(v) || v.length < 10) { addr.setError(P.addressError); addr.input.focus(); return; }
        state.address = { mode: 'manual', label: v, occupant: occupant.input.value.trim() };
        state.layer = null;
        rerender();
      },
    }));
  } else {
    const pdl = field({
      label: P.pdlLabel, name: 'pdl', placeholder: P.pdlPlaceholder, inputmode: 'numeric', maxlength: 14, value: state.address?.mode === 'auto' ? state.address.pdl : '', required: true, autocomplete: 'off',
    });
    out.push(pdl.el, button(P.submit, {
      class: 'button primary souscription-submit',
      onclick: () => {
        const v = pdl.input.value.replace(/\s/g, '');
        if (!/^\d{14}$/.test(v)) { pdl.setError(P.pdlError); pdl.input.focus(); return; }
        state.address = { mode: 'auto', pdl: v, label: `PDL/PCE ${v}` };
        state.layer = null;
        rerender();
      },
    }));
  }
  return out;
}

const LAYERS = {
  energies: { widget: energiesWidget },
  client: { widget: clientWidget, back: 'energies' },
  date: { widget: dateWidget, back: 'client' },
  adresse: { widget: addressWidget, back: 'date' },
};

function renderLayer(ctx) {
  const layer = LAYERS[state.layer];
  const back = layer.back ? h('button', {
    type: 'button', class: 'souscription-back', onclick: () => { state.layer = layer.back; ctx.rerender(); },
  }, T.back) : null;
  const question = Object.keys(LAYER_OF).find((k) => LAYER_OF[k] === state.layer);
  return h(
    'section',
    { class: 'souscription-layer', 'aria-label': T.questions[question] },
    back,
    stepContent(state.layer, layer.widget(ctx)),
  );
}

function renderProjet(ctx, card) {
  const box = h('div', { class: 'souscription-card' }, h('h2', { class: 'souscription-card-title', tabindex: '-1' }, card.title));
  const qButton = (q) => {
    const idx = QUESTIONS.indexOf(q);
    const enabled = QUESTIONS.slice(0, idx).every((p) => answerOf(p));
    const answer = answerOf(q);
    const current = state.layer === LAYER_OF[q];
    return h('button', {
      type: 'button',
      class: `souscription-question${answer ? ' is-done' : ''}${current ? ' is-current' : ''}`,
      disabled: !enabled,
      'aria-expanded': current ? 'true' : 'false',
      onclick: () => { state.layer = LAYER_OF[q]; ctx.rerender(); },
    }, answer ? icon('check') : icon(`btn-${q}`), h('span', {}, answer || T.questions[q]));
  };
  box.append(
    qButton('energies'),
    h('div', { class: 'souscription-question-row' }, qButton('situation'), qButton('date')),
    qButton('adresse'),
  );

  const promoId = nextId('promo');
  const promoMsg = h('p', { class: `souscription-error${state.promoOk ? ' is-ok' : ''}`, 'aria-live': 'polite' }, state.promoOk ? T.promo.ok : '');
  const promoInput = h('input', {
    id: promoId, type: 'text', name: 'promoCode', placeholder: T.promo.placeholder, value: state.promo, autocomplete: 'off', maxlength: 9,
  });
  const applyPromo = () => {
    state.promo = promoInput.value.trim();
    state.promoOk = /^[A-Z]{3}\d{6}$/.test(state.promo);
    promoMsg.textContent = state.promoOk ? T.promo.ok : T.promo.error;
    promoMsg.classList.toggle('is-ok', state.promoOk);
  };
  box.append(h(
    'div',
    { class: 'souscription-promo' },
    card.promoImage ? card.promoImage.cloneNode(true) : null,
    h(
      'div',
      { class: 'souscription-promo-field' },
      h('label', { for: promoId, html: card.promoLabel }),
      h('div', { class: 'souscription-promo-input' }, promoInput, h('button', {
        type: 'button', class: 'souscription-promo-apply', 'aria-label': T.promo.applyLabel, onclick: applyPromo,
      }, T.promo.apply)),
      promoMsg,
    ),
  ));

  const ctaErr = errorLine();
  box.append(h('div', { class: 'souscription-cta' }, button(card.cta, {
    class: `button primary${projetDone() ? '' : ' is-disabled'}`,
    'aria-disabled': projetDone() ? 'false' : 'true',
    onclick: () => {
      if (!projetDone()) { ctaErr.textContent = T.ctaError; return; }
      ctx.go('offre');
    },
  }), ctaErr));

  const aside = h('div', { class: 'souscription-aside' });
  if (state.layer) aside.append(renderLayer(ctx));
  else {
    aside.append(h('h2', { class: 'souscription-hook' }, card.hook));
    if (card.image) aside.append(h('div', { class: 'souscription-illustration' }, card.image.cloneNode(true)));
  }
  return h('div', { class: 'souscription-projet' }, box, aside);
}

/* ---------- recap ---------- */
const chosenOffer = () => store.offers.find((o) => o.id === state.offerId);
const chosenOptions = () => store.options.filter((o) => state.options.includes(o.id));
const total = () => (chosenOffer()?.price || 0) + chosenOptions().reduce((s, x) => s + x.price, 0);

function renderRecap(ctx) {
  const R = T.recap;
  const row = (label, value, step) => h(
    'div',
    { class: 'souscription-recap-row' },
    h('dt', {}, label),
    h('dd', {}, value || '—', step ? h('button', { type: 'button', class: 'souscription-recap-edit', onclick: () => ctx.go(step) }, R.edit) : null),
  );
  const o = chosenOffer();
  return h(
    'aside',
    { class: 'souscription-recap', 'aria-label': R.title },
    h('h2', { class: 'souscription-recap-title' }, R.title),
    h(
      'dl',
      {},
      row(R.energies, answerOf('energies'), 'projet'),
      row(R.situation, answerOf('situation')),
      row(R.date, answerOf('date')),
      row(R.adresse, answerOf('adresse')),
      row(R.offre, o ? o.name : null, 'offre'),
      row(R.options, chosenOptions().map((x) => x.name).join(', ') || R.none, 'options'),
    ),
    o ? h('p', { class: 'souscription-recap-total' }, h('span', {}, R.total), h('strong', {}, `${euros(total())}/mois`)) : null,
  );
}

/* ---------- steps 2..8 ---------- */
function stepShell(ctx, id, content, { recap = true } = {}) {
  const idx = STEPS.findIndex((s) => s.id === id);
  const back = idx > 1 && id !== 'confirmation' ? h('button', { type: 'button', class: 'souscription-back', onclick: () => ctx.go(STEPS[idx - 1].id) }, T.back) : null;
  const stepper = id === 'confirmation' ? null : h('ol', { class: 'souscription-stepper' }, STEPS.slice(1, -1).map((s, i) => h('li', {
    class: `${i + 1 < idx ? 'is-done' : ''}${i + 1 === idx ? ' is-current' : ''}`.trim() || null,
    'aria-current': i + 1 === idx ? 'step' : null,
  }, h('span', { class: 'souscription-stepper-index' }, String(i + 1)), h('span', { class: 'souscription-stepper-label' }, s.label))));
  return h(
    'div',
    { class: `souscription-step souscription-step-${id}` },
    stepper,
    h(
      'div',
      { class: `souscription-step-layout${recap ? '' : ' no-recap'}` },
      h('div', { class: 'souscription-step-main' }, back, content),
      recap ? renderRecap(ctx) : null,
    ),
  );
}

function itemCard(item, selected, label, onclick, prefix) {
  return h(
    'article',
    { class: `souscription-offer${selected ? ' is-selected' : ''}` },
    item.badge ? h('p', { class: `souscription-badge souscription-badge-${/promo/i.test(item.badge) ? 'promo' : 'new'}` }, item.badge) : null,
    h('h3', {}, item.name),
    h('div', { class: 'souscription-offer-desc', html: item.desc }),
    h(
      'p',
      { class: 'souscription-offer-price' },
      h('strong', {}, `${prefix || ''}${euros(item.price)}`),
      '/mois',
      prefix ? null : h('span', {}, T.offre.priceNote),
    ),
    button(label, { 'aria-pressed': selected ? 'true' : 'false', onclick }, selected ? 'primary' : 'secondary'),
  );
}

function renderOffre(ctx) {
  const same = (o) => o.energies.length === state.energies.length
    && o.energies.every((e) => state.energies.includes(e));
  const list = store.offers.filter(same);
  const pick = (o) => () => {
    state.offerId = o.id;
    const compatible = (id) => store.options.find((x) => x.id === id
      && x.energies.some((e) => state.energies.includes(e)));
    state.options = state.options.filter(compatible);
    ctx.go('options');
  };
  const cards = list.length
    ? h('div', { class: 'souscription-offers' }, list.map((o) => itemCard(o, state.offerId === o.id, state.offerId === o.id ? T.offre.chosen : T.offre.choose, pick(o))))
    : h('p', {}, T.offre.none);
  return stepShell(ctx, 'offre', stepContent('offre', cards, { anchor: '.souscription-offres' }), { recap: false });
}

function renderOptions(ctx) {
  const list = store.options.filter((x) => x.energies.some((e) => state.energies.includes(e)));
  const cards = h('div', { class: 'souscription-options' }, list.map((x) => {
    const on = state.options.includes(x.id);
    return itemCard(x, on, on ? T.options.added : T.options.add, () => {
      state.options = on ? state.options.filter((id) => id !== x.id) : [...state.options, x.id];
      ctx.rerender();
    }, '+ ');
  }));
  return stepShell(ctx, 'options', [
    stepContent('options', cards, { anchor: '.souscription-options' }),
    h('p', { class: 'souscription-actions' }, button(T.next, { onclick: () => ctx.go('coordonnees') })),
  ]);
}

function renderCoordonnees(ctx) {
  const C = T.coordonnees;
  const c = state.coords;
  const civ = h(
    'fieldset',
    { class: 'souscription-radios souscription-inline' },
    h('legend', {}, `${C.civility} *`),
    choice({
      name: 'civilite', value: 'Mme', label: C.madame, checked: c.civilite === 'Mme',
    }),
    choice({
      name: 'civilite', value: 'M', label: C.monsieur, checked: c.civilite === 'M',
    }),
  );
  const civErr = errorLine();
  const f = {
    prenom: field({
      label: C.firstName, name: 'prenom', value: c.prenom, required: true, autocomplete: 'given-name',
    }),
    nom: field({
      label: C.lastName, name: 'nom', value: c.nom, required: true, autocomplete: 'family-name',
    }),
    email: field({
      label: C.email, name: 'email', type: 'email', value: c.email, required: true, autocomplete: 'email',
    }),
    tel: field({
      label: C.phone, name: 'tel', type: 'tel', value: c.tel, required: true, autocomplete: 'tel', inputmode: 'tel',
    }),
    naissance: field({
      label: C.birthdate, name: 'naissance', type: 'date', value: c.naissance, required: true, autocomplete: 'bday',
    }),
  };
  const consent = (name, text) => choice({
    type: 'checkbox', name, value: '1', label: text, checked: !!c[name], cls: 'souscription-consent',
  });
  const consents = [consent('rgpdEngie', C.rgpdEngie), consent('rgpdPartners', C.rgpdPartners)];
  if (state.promoOk) consents.push(consent('parrainage', C.parrainage));
  const form = h(
    'div',
    { class: 'souscription-form' },
    civ,
    civErr,
    h('div', { class: 'souscription-form-row' }, f.prenom.el, f.nom.el),
    f.email.el,
    h('div', { class: 'souscription-form-row' }, f.tel.el, f.naissance.el),
    h('div', { class: 'souscription-consents' }, consents),
  );
  const submit = () => {
    let ok = true;
    const civV = civ.querySelector('input:checked');
    civErr.textContent = civV ? '' : T.required;
    if (!civV) ok = false;
    Object.entries(f).forEach(([k, fl]) => {
      const v = fl.input.value.trim();
      let msg = v ? '' : T.required;
      if (!msg && k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = C.emailError;
      if (!msg && k === 'tel' && !/^0\d{9}$/.test(v.replace(/[\s.]/g, ''))) msg = C.phoneError;
      fl.setError(msg);
      if (msg) ok = false;
    });
    if (!ok) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    state.coords = {
      civilite: civV.value,
      ...Object.fromEntries(Object.entries(f).map(([k, fl]) => [k, fl.input.value.trim()])),
      ...Object.fromEntries(['rgpdEngie', 'rgpdPartners', 'parrainage'].map((k) => [k, !!form.querySelector(`input[name="${k}"]:checked`)])),
    };
    ctx.go('releves');
  };
  form.append(h('p', { class: 'souscription-actions' }, button(T.next, { onclick: submit })));
  return stepShell(ctx, 'coordonnees', stepContent('coordonnees', form));
}

function renderReleves(ctx) {
  const R = T.releves;
  const fields = state.energies.map((e) => [e, field({
    label: R[e], name: `releve-${e}`, inputmode: 'numeric', value: state.releves[e] || '', autocomplete: 'off',
  })]);
  const submit = () => {
    let ok = true;
    fields.forEach(([, fl]) => {
      const v = fl.input.value.trim();
      const msg = v && !/^\d+$/.test(v) ? R.numberError : '';
      fl.setError(msg);
      if (msg) ok = false;
    });
    if (!ok) return;
    state.releves = Object.fromEntries(fields.map(([e, fl]) => [e, fl.input.value.trim()]));
    ctx.go('paiement');
  };
  const widget = [
    h('div', { class: 'souscription-form-row' }, fields.map(([, fl]) => fl.el)),
    h('p', { class: 'souscription-actions' }, button(T.next, { onclick: submit }), button(T.skip, { onclick: () => ctx.go('paiement') }, 'secondary')),
  ];
  return stepShell(ctx, 'releves', stepContent('releves', widget));
}

function renderPaiement(ctx) {
  const P = T.paiement;
  const days = h(
    'fieldset',
    { class: 'souscription-radios souscription-days' },
    h('legend', {}, P.dayTitle),
    P.days.map((d) => choice({
      name: 'jour', value: String(d), label: fmt(P.dayLabel, { jour: d }), checked: state.payDay === d,
    })),
  );
  const err = errorLine();
  const iban = field({
    label: P.iban, name: 'iban', placeholder: 'FR76 •••• •••• •••• •••• •••• •••', disabled: true,
  });
  const widget = [
    days,
    info(P.dayInfo),
    err,
    iban.el,
    h('p', { class: 'souscription-demo-inline' }, P.ibanDemo),
    h('p', { class: 'souscription-actions' }, button(T.next, {
      onclick: () => {
        const v = days.querySelector('input:checked');
        if (!v) { err.textContent = P.dayError; return; }
        state.payDay = Number(v.value);
        ctx.go('mandat');
      },
    })),
  ];
  return stepShell(ctx, 'paiement', stepContent('paiement', widget));
}

function renderMandat(ctx) {
  const M = T.mandat;
  const err = errorLine();
  const widget = [
    state.mandateSigned
      ? h('p', { class: 'souscription-success', role: 'status' }, icon('check'), M.signed)
      : h('p', { class: 'souscription-actions' }, button(M.sign, { onclick: () => { state.mandateSigned = true; ctx.rerender(); } }, 'secondary')),
    h('p', {}, M.validateText),
    err,
    h('p', { class: 'souscription-actions' }, button(T.validate, {
      onclick: () => {
        if (!state.mandateSigned) { err.textContent = M.signError; return; }
        ctx.go('confirmation');
      },
    })),
  ];
  return stepShell(ctx, 'mandat', stepContent('mandat', widget));
}

function renderConfirmation(ctx) {
  const vars = { prenom: state.coords.prenom || '', date: state.date ? longDate(state.date) : '' };
  const widget = [
    h('p', { class: 'souscription-demo-inline' }, T.confirmation.mailDemo),
    h('p', { class: 'souscription-actions' }, button(T.confirmation.restart, { onclick: () => { state = initialState(); ctx.go('projet'); } }, 'secondary')),
  ];
  return stepShell(ctx, 'confirmation', stepContent('confirmation', widget, { vars }), { recap: false });
}

const RENDERERS = {
  offre: renderOffre,
  options: renderOptions,
  coordonnees: renderCoordonnees,
  releves: renderReleves,
  paiement: renderPaiement,
  mandat: renderMandat,
  confirmation: renderConfirmation,
};

/* ---------- block ---------- */
export default function decorate(block) {
  const card = readCard(block);
  block.textContent = '';
  collectSections(block);
  const app = h('div', { class: 'souscription-app' });
  block.prepend(h('p', { class: 'souscription-demo', role: 'note' }, T.demoNotice), app);

  const currentStep = () => {
    const id = window.location.hash.replace('#', '');
    return STEPS.some((s) => s.id === id) ? id : 'projet';
  };
  const allowedIndex = () => {
    if (!projetDone()) return 0;
    if (!state.offerId) return 1;
    return Math.max(2, state.reached);
  };

  let lastStep = null;
  const ctx = {};
  ctx.rerender = () => {
    let id = currentStep();
    if (STEPS.findIndex((s) => s.id === id) > allowedIndex()) {
      id = STEPS[allowedIndex()].id;
      window.history.replaceState(null, '', id === 'projet' ? window.location.pathname : `#${id}`);
    }
    state.reached = Math.max(state.reached, STEPS.findIndex((s) => s.id === id));
    unmountSections();
    app.textContent = '';
    app.append(id === 'projet' ? renderProjet(ctx, card) : RENDERERS[id](ctx));
    if (lastStep !== null && lastStep !== id) {
      block.scrollIntoView({ behavior: 'smooth', block: 'start' });
      app.querySelector('.souscription-step-title, .souscription-card-title')?.focus({ preventScroll: true });
    } else if (id === 'projet' && state.layer) {
      app.querySelector('.souscription-layer input, .souscription-layer button')?.focus({ preventScroll: true });
    }
    lastStep = id;
  };
  ctx.go = (id) => {
    // moving through the funnel's own buttons unlocks the target step
    state.reached = Math.max(state.reached, STEPS.findIndex((s) => s.id === id));
    const target = id === 'projet' ? window.location.pathname : `#${id}`;
    const current = window.location.hash || window.location.pathname;
    if (current !== target) window.history.pushState(null, '', target);
    ctx.rerender();
  };
  window.addEventListener('popstate', ctx.rerender);
  window.addEventListener('hashchange', ctx.rerender);
  ctx.rerender();
}
