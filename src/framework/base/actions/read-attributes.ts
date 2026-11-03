import type { Element } from '../i-page';

export function readAttributes(
  elements: Element,
  name: string,
): Cypress.Chainable<Array<string | null>> {
  return elements.then(($elements) =>
    $elements.toArray().map((element) => element.getAttribute(name)),
  );
}
