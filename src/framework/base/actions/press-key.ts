import type { Element } from '../i-page';

/** `key` is a Cypress special-character name without braces, e.g. 'esc' or 'enter'. */
export function pressKey(element: Element, key: string): void {
  element.type(`{${key}}`);
}
