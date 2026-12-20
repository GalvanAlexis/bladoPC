"use client";

import { useEffect } from 'react';

const REVEAL_SELECTOR = '.reveal, .reveal-fade';

export default function RevealObserver() {
  useEffect(() => {
    const revealAll = () => {
      document
        .querySelectorAll(REVEAL_SELECTOR)
        .forEach((element) => element.classList.add('in-view'));
    };

    if (typeof IntersectionObserver === 'undefined') {
      revealAll();

      const fallbackObserver =
        typeof MutationObserver !== 'undefined'
          ? new MutationObserver(revealAll)
          : null;

      if (fallbackObserver) {
        fallbackObserver.observe(document.body, { childList: true, subtree: true });
      }

      return () => fallbackObserver?.disconnect();
    }

    const observed = new WeakSet<Element>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    const observeElement = (element: Element) => {
      if (observed.has(element) || element.classList.contains('in-view')) return;
      observed.add(element);
      observer.observe(element);
    };

    const observeTree = (root: ParentNode) => {
      if (root instanceof Element && root.matches(REVEAL_SELECTOR)) {
        observeElement(root);
      }
      root.querySelectorAll(REVEAL_SELECTOR).forEach(observeElement);
    };

    observeTree(document);

    const mutationObserver =
      typeof MutationObserver !== 'undefined'
        ? new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
              mutation.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) {
                  observeTree(node as Element);
                }
              });
            });
          })
        : null;

    mutationObserver?.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutationObserver?.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
