/*
 * Souscription — single-page prototype of the ENGIE subscription funnel (tel4).
 * Authored rows (key | value): Titre, Accroche, Image, Parrainage, Bouton.
 * Steps are routed with the URL hash (#offre, #options, ...). The prototype keeps the
 * visitor's answers in memory only: it calls no service and sends no data anywhere.
 */
import {
  STEPS, TEXTS, OFFERS, OPTIONS, SAMPLE_ADDRESSES, AUTHORING, LIST_GROUPS,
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
const fmt = (s, vars) => s.replace(/\{\s*\{?\s*(\w+)\s*\}?\s*\}/g, (m, k) => (vars[k] ?? ''));
const euros = (n) => `${n.toFixed(2).replace('.', ',').replace(',00', '')} €`;
const longDate = (d) => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });

function button(label, attrs = {}, variant = 'primary') {
  return h('button', { type: 'button', class: `button ${variant}`, ...attrs }, label);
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
  const input = h('input', {
    type, id, name, value, checked,
  });
  return h(
    'div',
    { class: `souscription-choice ${cls}` },
    input,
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
const offer = () => OFFERS.find((o) => o.id === state.offerId);
const energiesKey = () => (state.energies.length === 2 ? 'both' : state.energies[0]);
const matches = (item) => (item.energies.length === state.energies.length
  ? item.energies.every((e) => state.energies.includes(e))
  : false);

/* ---------- authored content ---------- */
/* cell value: plain text, or the inner HTML when the author used formatting */
function cellValue(cell) {
  let node = cell;
  if (cell.children.length === 1 && cell.firstElementChild.tagName === 'P') node = cell.firstElementChild;
  const html = node.innerHTML.trim();
  return /<(?!br\b)[a-z]/i.test(html) || html.includes('<br') ? html : node.textContent.trim();
}

const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const parseEnergies = (v) => {
  const t = v.toLowerCase();
  const out = [];
  if (/lec/.test(t)) out.push('elec');
  if (/gaz/.test(t)) out.push('gaz');
  return out.length ? out : ['elec'];
};
const parsePrice = (v) => Number.parseFloat(String(v).replace(',', '.').replace(/[^\d.]/g, '')) || 0;

function setPath(path, value) {
  if (path.startsWith('steps.')) {
    const step = STEPS.find((st) => st.id === path.slice(6));
    if (step) step.label = value;
    return;
  }
  if (path === 'paiement.days') {
    const days = String(value).split(/[,;\s]+/).map(Number).filter((d) => d >= 1 && d <= 31);
    if (days.length) T.paiement.days = days;
    return;
  }
  const keys = path.split('.');
  const last = keys.pop();
  const target = keys.reduce((o, k) => (o ? o[k] : undefined), T);
  if (target && typeof target[last] === 'string') target[last] = value;
}

/* list group rows -> config arrays (an empty group keeps the defaults) */
function applyLists(lists) {
  const text = (c) => (c ? c.textContent.trim() : '');
  const replace = (arr, items) => { if (items.length) arr.splice(0, arr.length, ...items); };
  replace(OFFERS, (lists.offres || []).map((r) => ({
    id: slug(text(r[0])),
    name: text(r[0]),
    energies: parseEnergies(text(r[1])),
    badge: text(r[2]) || undefined,
    promo: text(r[3]) || undefined,
    desc: r[4] ? cellValue(r[4]) : '',
    price: parsePrice(text(r[5])),
  })).filter((o) => o.name));
  replace(OPTIONS, (lists.options || []).map((r) => ({
    id: slug(text(r[0])), name: text(r[0]), energies: parseEnergies(text(r[1])), desc: r[2] ? cellValue(r[2]) : '', price: parsePrice(text(r[3])),
  })).filter((o) => o.name));
  const icons = T.offre.reassurance.map((x) => x.icon);
  replace(T.offre.reassurance, (lists.reassurance || []).filter((r) => r[0])
    .map((r, i) => ({ icon: icons[i % icons.length], html: cellValue(r[0]) })));
  replace(T.confirmation.steps.EMDM, (lists.etapesEMDM || []).map((r) => ({ title: text(r[0]), desc: r[1] ? cellValue(r[1]) : '' })).filter((x) => x.title));
  replace(T.confirmation.steps.CHF, (lists.etapesCHF || []).map((r) => ({ title: text(r[0]), desc: r[1] ? cellValue(r[1]) : '' })).filter((x) => x.title));
  replace(SAMPLE_ADDRESSES, (lists.adresses || []).map((r) => text(r[0])).filter(Boolean));
}

/*
 * Reads the block table: the first rows (no group) are the step-1 card; then a one-cell row
 * opens a group ("Étape : Offre", "Liste : Offres", ...) whose rows override the defaults.
 */
function readAuthored(block) {
  const cfg = {};
  const lists = {};
  let group = null;
  const norm = (t) => t.replace(/\s+/g, ' ').trim().toLowerCase();
  const fieldGroups = Object.fromEntries(AUTHORING.map((g) => [norm(g.group), g]));
  const listGroups = Object.fromEntries(Object.entries(LIST_GROUPS)
    .map(([k, g]) => [norm(g.group), { key: k, ...g }]));

  [...block.children].forEach((row) => {
    const cells = [...row.children];
    if (!cells.length) return;
    const first = norm(cells[0].textContent);
    if (cells.length === 1 && (fieldGroups[first] || listGroups[first])) {
      group = fieldGroups[first] || listGroups[first];
      return;
    }
    if (!group) {
      const [, value] = cells;
      if (value) cfg[first] = value;
      return;
    }
    if (group.columns) {
      // skip the column-names row
      if (cells.every((c, i) => norm(c.textContent) === norm(group.columns[i] || ''))) return;
      (lists[group.key] ||= []).push(cells);
      return;
    }
    const match = group.fields.find(([label]) => norm(label) === first);
    if (match && cells[1]) {
      const [, path] = match;
      const link = path.endsWith('Href') ? cells[1].querySelector('a') : null;
      setPath(path, link ? link.getAttribute('href') : cellValue(cells[1]));
    }
  });
  applyLists(lists);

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

/* ---------- step 1: projet ---------- */
const QUESTIONS = ['energies', 'situation', 'date', 'adresse'];
const LAYER_OF = {
  energies: 'energies', situation: 'client', date: 'date', adresse: 'adresse',
};

function answerOf(q) {
  if (q === 'energies') return state.energies.length ? T.projet.energies.answers[energiesKey()] : null;
  if (q === 'situation') return state.situation ? T.projet.situation[state.situation] : null;
  if (q === 'date') return state.date ? longDate(state.date) : null;
  if (q === 'adresse') return state.address ? state.address.label : null;
  return null;
}

function renderLayer(ctx) {
  const { rerender } = ctx;
  const back = (to) => h('button', {
    type: 'button', class: 'souscription-back', onclick: () => { state.layer = to; rerender(); },
  }, T.back);
  const P = T.projet;
  let body;

  if (state.layer === 'energies') {
    const err = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
    const group = h(
      'div',
      { class: 'souscription-cards', role: 'group', 'aria-label': P.energies.title },
      choice({
        type: 'checkbox', name: 'energie', value: 'elec', label: P.energies.elec, checked: state.energies.includes('elec'), iconName: 'electricite', cls: 'souscription-choice-card',
      }),
      choice({
        type: 'checkbox', name: 'energie', value: 'gaz', label: P.energies.gaz, checked: state.energies.includes('gaz'), iconName: 'gaz', cls: 'souscription-choice-card',
      }),
    );
    body = [
      h('h3', { class: 'souscription-layer-title' }, P.energies.title),
      group,
      info(P.energies.info),
      err,
      button(T.validate, {
        onclick: () => {
          const values = [...group.querySelectorAll('input:checked')].map((i) => i.value);
          if (!values.length) { err.textContent = P.energies.error; return; }
          state.energies = values;
          state.offerId = null;
          state.options = [];
          state.layer = state.situation ? null : 'client';
          rerender();
        },
      }),
    ];
  } else if (state.layer === 'client') {
    const err = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
    const clientGroup = h(
      'fieldset',
      { class: 'souscription-radios' },
      h('legend', { class: 'souscription-layer-title' }, P.client.title),
      choice({
        name: 'client', value: 'oui', label: P.client.yes, checked: state.client === true,
      }),
      choice({
        name: 'client', value: 'non', label: P.client.no, checked: state.client === false,
      }),
    );
    clientGroup.addEventListener('change', (e) => { state.client = e.target.value === 'oui'; rerender(); });
    const parts = [back('energies'), clientGroup];
    if (state.client === true) {
      parts.push(info(P.client.yesInfo), h('p', { class: 'souscription-actions' }, h('a', { class: 'button primary', href: P.client.yesHref }, P.client.yesLink)));
    } else if (state.client === false) {
      const sitGroup = h(
        'fieldset',
        { class: 'souscription-radios' },
        h('legend', { class: 'souscription-layer-title' }, P.situation.title),
        choice({
          name: 'situation', value: 'EMDM', label: P.situation.EMDM, checked: state.situation === 'EMDM',
        }),
        choice({
          name: 'situation', value: 'CHF', label: P.situation.CHF, checked: state.situation === 'CHF',
        }),
      );
      parts.push(sitGroup, err, button(T.validate, {
        onclick: () => {
          const v = sitGroup.querySelector('input:checked');
          if (!v) { err.textContent = P.situation.error; return; }
          state.situation = v.value;
          state.layer = state.date ? null : 'date';
          rerender();
        },
      }));
    }
    body = parts;
  } else if (state.layer === 'date') {
    // eslint-disable-next-line no-use-before-define
    const calendar = renderCalendar(ctx);
    body = [back('client'), h('h3', { class: 'souscription-layer-title' }, P.date.title), calendar, info(P.date.info)];
  } else if (state.layer === 'adresse') {
    // eslint-disable-next-line no-use-before-define
    body = [back('date'), ...renderAddress(ctx)];
  }
  return h('section', { class: 'souscription-layer', 'aria-label': T.projet.questions[Object.keys(LAYER_OF).find((k) => LAYER_OF[k] === state.layer)] || '' }, body);
}

function renderCalendar({ rerender }) {
  const P = T.projet.date;
  const min = new Date(); min.setHours(0, 0, 0, 0); min.setDate(min.getDate() + 1);
  const max = new Date(min); max.setMonth(max.getMonth() + 6);
  const err = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
  let view = new Date((state.date || min).getFullYear(), (state.date || min).getMonth(), 1);
  let selected = state.date;
  const wrap = h('div', { class: 'souscription-calendar' });

  const draw = () => {
    wrap.textContent = '';
    const monthLabel = view.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' });
    const prevDisabled = view <= new Date(min.getFullYear(), min.getMonth(), 1);
    const nextDisabled = view >= new Date(max.getFullYear(), max.getMonth(), 1);
    const grid = h('div', { class: 'souscription-calendar-grid', role: 'grid', 'aria-label': monthLabel });
    ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'].forEach((d) => grid.append(h('span', { class: 'souscription-calendar-dow', 'aria-hidden': 'true' }, d)));
    const offset = (view.getDay() + 6) % 7;
    for (let i = 0; i < offset; i += 1) grid.append(h('span'));
    const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    for (let d = 1; d <= days; d += 1) {
      const date = new Date(view.getFullYear(), view.getMonth(), d);
      const disabled = date < min || date > max;
      const isSel = selected && date.getTime() === selected.getTime();
      grid.append(h('button', {
        type: 'button',
        class: `souscription-day${isSel ? ' is-selected' : ''}`,
        disabled,
        'aria-pressed': isSel ? 'true' : 'false',
        'aria-label': date.toLocaleDateString('fr-FR', {
          weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
        }),
        // eslint-disable-next-line no-loop-func
        onclick: () => { selected = date; err.textContent = ''; draw(); },
      }, String(d)));
    }
    wrap.append(
      h(
        'div',
        { class: 'souscription-calendar-head' },
        h('button', {
          type: 'button', class: 'souscription-calendar-nav prev', 'aria-label': P.prev, disabled: prevDisabled, onclick: () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); draw(); },
        }),
        h('p', { class: 'souscription-calendar-month', 'aria-live': 'polite' }, monthLabel),
        h('button', {
          type: 'button', class: 'souscription-calendar-nav next', 'aria-label': P.next, disabled: nextDisabled, onclick: () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); draw(); },
        }),
      ),
      grid,
      err,
      button(T.validate, {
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

function renderAddress({ rerender }) {
  const P = T.projet.adresse;
  const mode = state.address?.mode || state.addressMode || null;
  const modes = h(
    'fieldset',
    { class: 'souscription-radios' },
    h('legend', { class: 'souscription-layer-title' }, state.situation === 'CHF' ? P.titleCHF : P.title),
    choice({
      name: 'adresse', value: 'manual', label: P.manual, checked: mode === 'manual',
    }),
    choice({
      name: 'adresse', value: 'auto', label: P.auto, checked: mode === 'auto',
    }),
  );
  modes.addEventListener('change', (e) => { state.addressMode = e.target.value; rerender(); });
  const out = [modes, info(state.situation === 'CHF' ? P.infoCHF : P.infoEMDM)];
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
    const update = () => {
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
    };
    addr.input.addEventListener('input', update);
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
    out.push(h('h3', { class: 'souscription-layer-subtitle' }, P.manualTitle), addr.el, occupant.el, h('p', { class: 'souscription-legal' }, P.consent), button(P.submit, {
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
    out.push(pdl.el, h('p', { class: 'souscription-legal' }, P.consent), button(P.submit, {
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

function renderProjet(ctx, authored) {
  const P = T.projet;
  const card = h('div', { class: 'souscription-card' }, h('h2', { class: 'souscription-card-title', tabindex: '-1' }, authored.title));
  const qButton = (q) => {
    const idx = QUESTIONS.indexOf(q);
    const enabled = QUESTIONS.slice(0, idx).every((p) => answerOf(p));
    const answer = answerOf(q);
    const current = state.layer === LAYER_OF[q] || (q === 'situation' && state.layer === 'client');
    return h('button', {
      type: 'button',
      class: `souscription-question${answer ? ' is-done' : ''}${current ? ' is-current' : ''}`,
      disabled: !enabled,
      'aria-expanded': current ? 'true' : 'false',
      onclick: () => { state.layer = LAYER_OF[q]; ctx.rerender(); },
    }, answer ? icon('check') : icon(`btn-${q}`), h('span', {}, answer || P.questions[q]));
  };
  card.append(
    qButton('energies'),
    h('div', { class: 'souscription-question-row' }, qButton('situation'), qButton('date')),
    qButton('adresse'),
  );

  // referral code
  const promoId = nextId('promo');
  const promoMsg = h('p', { class: 'souscription-error', 'aria-live': 'polite' }, state.promoOk ? P.promo.ok : '');
  if (state.promoOk) promoMsg.classList.add('is-ok');
  const promoInput = h('input', {
    id: promoId, type: 'text', name: 'promoCode', placeholder: P.promo.placeholder, value: state.promo, autocomplete: 'off', maxlength: 9,
  });
  const applyPromo = () => {
    const v = promoInput.value.trim();
    state.promo = v;
    state.promoOk = /^[A-Z]{3}\d{6}$/.test(v);
    promoMsg.textContent = state.promoOk ? P.promo.ok : P.promo.error;
    promoMsg.classList.toggle('is-ok', state.promoOk);
  };
  card.append(h(
    'div',
    { class: 'souscription-promo' },
    authored.promoImage ? authored.promoImage.cloneNode(true) : null,
    h(
      'div',
      { class: 'souscription-promo-field' },
      h('label', { for: promoId, html: authored.promoLabel }),
      h(
        'div',
        { class: 'souscription-promo-input' },
        promoInput,
        h('button', {
          type: 'button', class: 'souscription-promo-apply', 'aria-label': P.promo.applyLabel, onclick: applyPromo,
        }, P.promo.apply),
      ),
      promoMsg,
    ),
  ));

  const ctaErr = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
  card.append(h('div', { class: 'souscription-cta' }, button(authored.cta, {
    class: `button primary${projetDone() ? '' : ' is-disabled'}`,
    'aria-disabled': projetDone() ? 'false' : 'true',
    onclick: () => {
      if (!projetDone()) { ctaErr.textContent = P.ctaError; return; }
      ctx.go('offre');
    },
  }), ctaErr));

  const aside = h('div', { class: 'souscription-aside' });
  if (state.layer) aside.append(renderLayer(ctx));
  else {
    aside.append(h('h2', { class: 'souscription-hook' }, authored.hook));
    if (authored.image) aside.append(h('div', { class: 'souscription-illustration' }, authored.image.cloneNode(true)));
  }
  return h('div', { class: 'souscription-projet' }, card, aside);
}

/* ---------- recap ---------- */
function total() {
  const o = offer();
  const opts = OPTIONS.filter((x) => state.options.includes(x.id)).reduce((s, x) => s + x.price, 0);
  return (o ? o.price : 0) + opts;
}

function renderRecap(ctx) {
  const R = T.recap;
  const row = (label, value, step) => h(
    'div',
    { class: 'souscription-recap-row' },
    h('dt', {}, label),
    h('dd', {}, value || '—', step ? h('button', { type: 'button', class: 'souscription-recap-edit', onclick: () => ctx.go(step) }, R.edit) : null),
  );
  const o = offer();
  const opts = OPTIONS.filter((x) => state.options.includes(x.id)).map((x) => x.name).join(', ');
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
      row(R.options, opts || R.none, 'options'),
    ),
    o ? h('p', { class: 'souscription-recap-total' }, h('span', {}, R.total), h('strong', {}, `${euros(total())}/mois`)) : null,
  );
}

/* ---------- steps 2..8 ---------- */
function stepShell(ctx, id, title, content, { recap = true } = {}) {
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
      h('div', { class: 'souscription-step-main' }, back, h('h2', { class: 'souscription-step-title', tabindex: '-1' }, title), content),
      recap ? renderRecap(ctx) : null,
    ),
  );
}

function renderOffre(ctx) {
  const O = T.offre;
  const single = (o) => o.energies.length === 1 && o.energies[0] === state.energies[0];
  const list = OFFERS.filter((o) => (state.energies.length === 2 ? matches(o) : single(o)));
  const cards = h('div', { class: 'souscription-offers' }, list.map((o) => h(
    'article',
    { class: `souscription-offer${state.offerId === o.id ? ' is-selected' : ''}` },
    o.badge ? h('p', { class: `souscription-badge souscription-badge-${o.badge === 'Promo' ? 'promo' : 'new'}` }, o.badge) : null,
    h('h3', {}, o.name),
    h('p', { class: 'souscription-offer-desc' }, o.desc),
    o.promo ? h('p', { class: 'souscription-offer-promo' }, o.promo) : null,
    h('p', { class: 'souscription-offer-price' }, h('strong', {}, `${euros(o.price)}`), '/mois', h('span', {}, O.priceNote)),
    button(state.offerId === o.id ? O.chosen : O.choose, {
      'aria-pressed': state.offerId === o.id ? 'true' : 'false',
      onclick: () => {
        state.offerId = o.id;
        const compatible = (id) => OPTIONS.find((x) => x.id === id
          && x.energies.some((e) => state.energies.includes(e)));
        state.options = state.options.filter(compatible);
        ctx.go('options');
      },
    }, state.offerId === o.id ? 'primary' : 'secondary'),
  )));
  const reassurance = h(
    'div',
    { class: 'souscription-reassurance' },
    h('h3', {}, O.reassuranceTitle),
    h('ul', {}, O.reassurance.map((r) => h('li', {}, icon(r.icon, 'souscription-reassurance-icon'), h('p', { html: r.html })))),
  );
  return stepShell(ctx, 'offre', O.title, [info(O.estimation), cards, reassurance], { recap: false });
}

function renderOptions(ctx) {
  const O = T.options;
  const list = OPTIONS.filter((x) => x.energies.some((e) => state.energies.includes(e)));
  const cards = h('div', { class: 'souscription-options' }, list.map((x) => {
    const on = state.options.includes(x.id);
    return h(
      'article',
      { class: `souscription-option${on ? ' is-selected' : ''}` },
      h('h3', {}, x.name),
      h('p', {}, x.desc),
      h('p', { class: 'souscription-offer-price' }, h('strong', {}, `+ ${euros(x.price)}`), '/mois'),
      button(on ? O.added : O.add, {
        'aria-pressed': on ? 'true' : 'false',
        onclick: () => {
          state.options = on ? state.options.filter((id) => id !== x.id) : [...state.options, x.id];
          ctx.rerender();
        },
      }, on ? 'primary' : 'secondary'),
    );
  }));
  return stepShell(ctx, 'options', O.title, [
    h('p', { class: 'souscription-step-subtitle' }, O.subtitle),
    cards,
    info(O.reassurance),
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
  const civErr = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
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
    h('h3', {}, C.documentsTitle),
    info(`<strong>${C.felTitle}</strong><br>${C.felDesc}`),
    ...consents,
    h('p', { class: 'souscription-legal' }, C.bloctel),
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
    if (!ok) { form.querySelector('[aria-invalid="true"], input:not(:checked)')?.focus(); return; }
    state.coords = {
      civilite: civV.value,
      ...Object.fromEntries(Object.entries(f).map(([k, fl]) => [k, fl.input.value.trim()])),
      ...Object.fromEntries(['rgpdEngie', 'rgpdPartners', 'parrainage'].map((k) => [k, !!form.querySelector(`input[name="${k}"]:checked`)])),
    };
    ctx.go('releves');
  };
  return stepShell(ctx, 'coordonnees', C.title, [form, h('p', { class: 'souscription-actions' }, button(T.next, { onclick: submit }))]);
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
  return stepShell(ctx, 'releves', R.title, [
    h('p', { class: 'souscription-step-subtitle' }, R.subtitle),
    h('h3', {}, R.entryTitle),
    h('p', {}, R.explanation),
    h('div', { class: 'souscription-form-row' }, fields.map(([, fl]) => fl.el)),
    info(R.contact),
    h('p', { class: 'souscription-actions' }, button(T.next, { onclick: submit }), button(T.skip, { onclick: () => ctx.go('paiement') }, 'secondary')),
  ]);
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
  const err = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
  const iban = field({
    label: P.iban, name: 'iban', placeholder: 'FR76 •••• •••• •••• •••• •••• •••', disabled: true,
  });
  return stepShell(ctx, 'paiement', P.title, [
    info(`<strong>${P.argumentTitle}</strong><br>${P.argument}`),
    days,
    info(P.dayInfo),
    err,
    iban.el,
    h('p', { class: 'souscription-demo-inline' }, P.ibanDemo),
    h('p', { class: 'souscription-legal' }, P.ibanInfo),
    info(P.mensualite),
    h('p', { class: 'souscription-actions' }, button(T.next, {
      onclick: () => {
        const v = days.querySelector('input:checked');
        if (!v) { err.textContent = P.dayError; return; }
        state.payDay = Number(v.value);
        ctx.go('mandat');
      },
    })),
  ]);
}

function renderMandat(ctx) {
  const M = T.mandat;
  const err = h('p', { class: 'souscription-error', 'aria-live': 'polite' });
  const parts = [h('p', {}, M.text)];
  if (state.mandateSigned) {
    parts.push(h('p', { class: 'souscription-success', role: 'status' }, icon('check'), M.signed));
  } else {
    parts.push(h('p', { class: 'souscription-actions' }, button(M.sign, { onclick: () => { state.mandateSigned = true; ctx.rerender(); } }, 'secondary')));
  }
  parts.push(h('p', {}, M.validateText), err, h('p', { class: 'souscription-actions' }, button(T.validate, {
    onclick: () => {
      if (!state.mandateSigned) { err.textContent = M.signError; return; }
      ctx.go('confirmation');
    },
  })));
  return stepShell(ctx, 'mandat', M.title, parts);
}

function renderConfirmation(ctx) {
  const C = T.confirmation;
  const steps = C.steps[state.situation === 'CHF' ? 'CHF' : 'EMDM'];
  return stepShell(ctx, 'confirmation', fmt(C.title, { prenom: state.coords.prenom || '' }), [
    h('p', { class: 'souscription-step-subtitle' }, fmt(C.subtitle, { date: state.date ? longDate(state.date) : '' })),
    h('p', { class: 'souscription-success', role: 'status' }, icon('check'), `${C.mail} ${C.mailDemo}`),
    info(`<strong>${C.infoTitle}</strong> ${C.info}`),
    h('h3', {}, C.stepsTitle),
    h('ol', { class: 'souscription-timeline' }, steps.map((s) => h('li', {}, h('h4', {}, s.title), h('p', {}, s.desc)))),
    h(
      'p',
      { class: 'souscription-actions' },
      h('a', { class: 'button primary', href: '/' }, C.home),
      button(C.restart, { onclick: () => { state = initialState(); ctx.go('projet'); } }, 'secondary'),
    ),
  ], { recap: false });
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
  const authored = readAuthored(block);
  block.textContent = '';
  const notice = h('p', { class: 'souscription-demo', role: 'note' }, T.demoNotice);
  const app = h('div', { class: 'souscription-app' });
  block.append(notice, app);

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
    const idx = STEPS.findIndex((s) => s.id === id);
    if (idx > allowedIndex()) {
      id = STEPS[allowedIndex()].id;
      window.history.replaceState(null, '', id === 'projet' ? window.location.pathname : `#${id}`);
    }
    state.reached = Math.max(state.reached, STEPS.findIndex((s) => s.id === id));
    app.textContent = '';
    app.append(id === 'projet' ? renderProjet(ctx, authored) : RENDERERS[id](ctx));
    if (lastStep !== null && lastStep !== id) {
      block.scrollIntoView({ behavior: 'smooth', block: 'start' });
      app.querySelector('.souscription-step-title, .souscription-card-title')?.focus({ preventScroll: true });
    } else if (id === 'projet' && state.layer) {
      app.querySelector('.souscription-layer button, .souscription-layer input')?.focus({ preventScroll: true });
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
