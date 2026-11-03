import type { Element } from '../i-page';

// Cypress has no native hover; React's onMouseEnter/onMouseLeave are driven by mouseover/mouseout.
export function hover(element: Element): void {
  element.trigger('mouseover');
}

export function unhover(element: Element): void {
  element.trigger('mouseout');
}
