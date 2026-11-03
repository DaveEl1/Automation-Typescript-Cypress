import type { Element } from '../i-page';

export function click(element: Element, position?: Cypress.PositionType): void {
  if (position) {
    element.click(position);
  } else {
    element.click();
  }
}
