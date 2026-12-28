import type { IPage } from '../../base/i-page';
import { BasePage } from '../../base/base-page';
import { createPage } from '../../base/page-factory';
import { HomeLocators } from './home-locators';

export class HomePage extends BasePage<HomeLocators> {
  constructor(page: IPage = createPage(cy)) {
    super(page, new HomeLocators(page));
  }

  protected sectionNavButtonName(): string {
    return 'Home';
  }

  /** Home is what the site shows on load, so opening it must not depend on the nav bar. */
  override goToSection(): void {
    this.visit('/');
  }
}
