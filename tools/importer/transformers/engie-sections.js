/* eslint-disable */
/* global WebImporter */

/**
 * ENGIE particuliers sections transformer.
 * beforeTransform: insert <hr> section breaks (reverse order) while the section
 * elements still exist; styled sections get a temporary marker on their <hr>.
 * afterTransform: insert Section Metadata blocks for styled sections.
 */
const MARKER = 'data-excat-section-id';

function findSection(root, section) {
  const selectors = Array.isArray(section.selector) ? section.selector : [section.selector];
  for (let i = 0; i < selectors.length; i += 1) {
    const el = selectors[i] && root.querySelector(selectors[i]);
    if (el) return el;
  }
  return null;
}

export default function transform(hookName, element, payload) {
  const template = payload && payload.template;
  const sections = (template && template.sections) || [];
  if (sections.length < 2) return;
  const document = element.ownerDocument || payload.document;

  if (hookName === 'beforeTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const el = findSection(element, section);
      if (el && (i > 0 || section.style)) {
        const hr = document.createElement('hr');
        if (section.style) hr.setAttribute(MARKER, section.id);
        el.before(hr);
      }
    }
  }

  if (hookName === 'afterTransform') {
    for (let i = sections.length - 1; i >= 0; i -= 1) {
      const section = sections[i];
      const marker = element.querySelector(`hr[${MARKER}="${section.id}"]`);
      if (section.style) {
        const sectionMetadata = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        if (marker) {
          // Section Metadata goes at the end of the section: before the next <hr>
          let next = marker.nextElementSibling;
          while (next && next.tagName !== 'HR') next = next.nextElementSibling;
          if (next) next.before(sectionMetadata);
          else marker.parentElement.append(sectionMetadata);
        } else {
          const el = findSection(element, section);
          if (el) el.after(sectionMetadata);
        }
      }
      if (marker) {
        if (i === 0) marker.remove();
        else marker.removeAttribute(MARKER);
      }
    }
  }
}
