import { BaseActor } from '../../base/base-actor';
import { click } from '../../base/actions/click';
import { waitForText, waitForVisible } from '../../base/actions/wait';
import type { HomeLocators, SiteSection } from './home-locators';

export const SECTION_HEADINGS: Readonly<Record<SiteSection, string>> = {
  Home: 'React Automation Example',
  Products: 'Products',
  Forms: 'Forms',
  'UI Elements': 'UI Elements',
};

export class HomeActor extends BaseActor<HomeLocators> {
  openSectionFromNav(section: SiteSection): void {
    click(this.locators.sectionNavButton(section));
  }

  clickBrand(): void {
    click(this.locators.brandButton());
  }

  openProductManager(): void {
    click(this.locators.openProductManagerButton());
  }

  waitForSection(section: SiteSection): void {
    waitForVisible(waitForText(this.locators.sectionHeading(), SECTION_HEADINGS[section]));
  }
}
