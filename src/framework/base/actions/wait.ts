import type { Element } from '../i-page';

export function waitForVisible(element: Element): Element {
  return element.should('be.visible');
}

export function waitForEnabled(element: Element): Element {
  return element.should('be.enabled');
}

export function waitForText(element: Element, text: string): Element {
  return element.should('have.text', text);
}

export function waitForAbsent(element: Element): Element {
  return element.should('not.exist');
}
