import { BaseLocators } from '../../base/base-locators';

/** The four sections of the site, named by their nav button label. */
export type SiteSection = 'Home' | 'Products' | 'Forms' | 'UI Elements';

export class HomeLocators extends BaseLocators {
  brandButton() {
    return this.page.getByTestId('site-brand');
  }

  openProductManagerButton() {
    return this.page.getByTestId('home-browse-products');
  }

  /** Every section renders exactly one h1. */
  sectionHeading() {
    return this.page.get('h1');
  }

  /** The nav button(s) marked as the section being shown; the brand button is never marked. */
  currentNavButtons() {
    return this.page.get('nav[aria-label="Main"] [aria-current="page"]');
  }
}
