import { BaseValidator } from '../../base/base-validator';
import { readTexts } from '../../base/actions/read-texts';
import { ValidationResult } from '../../base/validation-result';
import { SECTION_HEADINGS } from './home-actor';
import type { HomeLocators, SiteSection } from './home-locators';

export class HomeValidator extends BaseValidator<HomeLocators> {
  /**
   * The site has no router (the URL stays at "/"), so the section being shown is identified by
   * its heading and by its nav button being the only one marked as current.
   */
  sectionShown(section: SiteSection): Cypress.Chainable<ValidationResult> {
    const heading = SECTION_HEADINGS[section];
    return readTexts(this.locators.sectionHeading()).then((headings) =>
      readTexts(this.locators.currentNavButtons()).then((current) =>
        headings.join(' | ') === heading && current.join(' | ') === section
          ? ValidationResult.ok(`${section} shown with heading "${heading}" and its nav marked`)
          : ValidationResult.fail(
              `heading [${headings.join(' | ')}] with nav [${current.join(' | ')}] marked current, expected [${heading}] with [${section}]`,
            ),
      ),
    );
  }
}
