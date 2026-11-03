import type { Element } from '../i-page';

export function focus(element: Element): void {
  element.focus();
}

export function blur(element: Element): void {
  element.blur();
}
