import type { Element } from '../i-page';

export function readTexts(elements: Element): Cypress.Chainable<string[]> {
  return elements.then(($elements) =>
    $elements.toArray().map((element) => (element.textContent ?? '').trim()),
  );
}
