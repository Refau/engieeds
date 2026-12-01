/* eslint-disable */
/* global WebImporter */

/**
 * Parser for accordion-faq (ENGIE FAQ accordion).
 * Source: .c-accordion2__main
 * One row per question: question text | answer rich text (links preserved).
 */
export default function parse(element, { document }) {
  const cells = [];

  element.querySelectorAll('.c-accordion2__section').forEach((section) => {
    const tab = section.querySelector('.c-accordion2__tab');
    const button = tab && tab.querySelector('.c-accordion2__button');
    const question = ((button || tab) ? (button || tab).textContent : '').trim().replace(/\s+/g, ' ');
    if (!question) return;

    const panel = section.querySelector('.c-accordion2__panelInner, .c-accordion2__panel');
    const answer = [];
    if (panel) {
      const wysiwygs = panel.querySelectorAll('.c-wysiwyg');
      const roots = wysiwygs.length ? [...wysiwygs] : [panel];
      roots.forEach((root) => {
        [...root.children].forEach((child) => {
          if (child.textContent.trim() || child.querySelector('img, picture')) answer.push(child);
        });
      });
    }

    cells.push([question, answer]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'accordion-faq', cells });
  element.replaceWith(block);
}
