/* eslint-disable */
/* global WebImporter */

/**
 * ENGIE particuliers cleanup transformer.
 * Removes non-authorable chrome (header, SEO pre-footer links, footer, sticky bars,
 * cookie consent, Mopinion survey, old-browser banner, modals), separators/spacers,
 * stylesheet <link>s and tracking artifacts. Also normalizes a few default-content
 * headings so they are authored correctly.
 * All selectors come from migration-work/cleaned.html.
 */
function removeAll(root, selectors) {
  selectors.forEach((sel) => {
    root.querySelectorAll(sel).forEach((el) => el.remove());
  });
}

export default function transform(hookName, element, payload) {
  const document = element.ownerDocument || payload.document;

  if (hookName === 'beforeTransform') {
    // Popups / overlays at body level
    removeAll(element, [
      'div.c-oldBrowsersBanner',
      '#tc-privacy-wrapper',
      '#privacy-overlay',
      '#surveyContent',
      '.mopinion-survey-content',
      '.mopinion-survey-mask',
      '.c-modal',
      '.c-tooltipBubble',
      'a.c-backToTop',
    ]);

    // Global header (#backToTop > div:nth-child(1), .headerV5), SEO links pre-footer
    // (#backToTop > div:nth-child(3), .c-seoLinks) and footer - migrated separately
    const backToTop = element.querySelector('#backToTop');
    if (backToTop) {
      [...backToTop.children].forEach((child) => {
        if (child.tagName === 'DIV' && (child.querySelector('.headerV5, .c-seoLinks') || child.matches('.headerV5'))) {
          child.remove();
        }
      });
    }
    removeAll(element, ['.headerV5', '.c-seoLinks', '#siteFooter']);

    // Sticky subscribe bar (#siteContent > div:nth-of-type(1)) and sticky contact
    element.querySelectorAll('.c-stickyBanner').forEach((banner) => {
      const siteContent = element.querySelector('#siteContent');
      let wrapper = banner;
      while (wrapper.parentElement && wrapper.parentElement !== siteContent) {
        wrapper = wrapper.parentElement;
      }
      if (wrapper.parentElement === siteContent && !wrapper.classList.contains('section')) {
        wrapper.remove();
      } else {
        banner.remove();
      }
    });
    removeAll(element, ['.c-stickyContact']);

    // Separators / spacers between sections
    removeAll(element, ['#siteContent > div.separator.section', '.c-spacer']);

    // rc5: section title is a <p>; author it as H2
    element.querySelectorAll('p.c-contact5Entry__title').forEach((p) => {
      const h2 = document.createElement('h2');
      h2.innerHTML = p.innerHTML;
      p.replaceWith(h2);
    });

    // rc9: H2 sits inside the tabs block element; move it before the block
    element.querySelectorAll('section.c-tabsOptionsServices').forEach((block) => {
      const h2 = block.querySelector('h2.c-tabsOptionsServices__title');
      if (h2) block.before(h2);
    });

    // Stylesheet links and scripts
    removeAll(element, ['link', 'script', 'noscript', 'style', 'iframe']);
  }

  if (hookName === 'afterTransform') {
    // Leftover non-authorable elements and tracking
    removeAll(element, ['link', 'script', 'noscript', 'style', 'iframe', 'object', 'embed']);
    element.querySelectorAll('a[href*="execute-api"]').forEach((a) => {
      if (!a.textContent.trim()) a.remove();
    });
    element.querySelectorAll('img').forEach((img) => {
      if (img.getAttribute('width') === '1' && img.getAttribute('height') === '1') img.remove();
    });
    element.querySelectorAll('[data-dimelo], [data-e-interchange-settings], [onclick], [data-tracking]').forEach((el) => {
      ['data-dimelo', 'data-e-interchange-settings', 'onclick', 'data-tracking'].forEach((a) => el.removeAttribute(a));
    });
  }
}
