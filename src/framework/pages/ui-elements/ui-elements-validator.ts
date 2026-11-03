import type { Element } from '../../base/i-page';
import { BaseValidator } from '../../base/base-validator';
import { elementExists } from '../../base/actions/element-exists';
import { getAttribute } from '../../base/actions/get-attribute';
import { readText } from '../../base/actions/read-text';
import { readTexts } from '../../base/actions/read-texts';
import { ValidationResult } from '../../base/validation-result';
import {
  DEPARTMENT_OPTIONS,
  NOTIFICATION_LABELS,
  RADIO_LABELS,
  type CountryOption,
  type DepartmentOption,
  type NotificationOption,
  type RadioOption,
} from './ui-elements-actor';
import type { UiElementsLocators } from './ui-elements-locators';

const OUTPUT_PREFIX = 'Output: ';
const SELECTED_PREFIX = 'Selected: ';
const NOTHING_SELECTED = 'Nothing selected';
const FILE_CLEAR_BUTTON_LABEL = 'Clear files';

export class UiElementsValidator extends BaseValidator<UiElementsLocators> {
  textFieldOutputMatches(expected: string): Cypress.Chainable<ValidationResult> {
    return this.outputShows(
      this.locators.textFieldOutput(),
      `${OUTPUT_PREFIX}${expected}`,
      'text field',
    );
  }

  passwordFieldMasksSecret(): Cypress.Chainable<ValidationResult> {
    return getAttribute(this.locators.passwordField(), 'type').then((type) =>
      type === 'password'
        ? ValidationResult.ok('Password field masks its value (input type="password")')
        : ValidationResult.fail(`Expected input type "password", but found "${type}"`),
    );
  }

  passwordVisibilityIs(visible: boolean): Cypress.Chainable<ValidationResult> {
    const expectedType = visible ? 'text' : 'password';
    const expectedLabel = visible ? 'Hide' : 'Show';
    return getAttribute(this.locators.passwordField(), 'type').then((type) =>
      readText(this.locators.passwordToggleVisibility()).then((label) =>
        type === expectedType && label === expectedLabel
          ? ValidationResult.ok(
              `Password input is type="${expectedType}" with toggle labelled "${expectedLabel}"`,
            )
          : ValidationResult.fail(
              `Expected type="${expectedType}" and toggle "${expectedLabel}", but found type="${type}" and toggle "${label}"`,
            ),
      ),
    );
  }

  clickCounterShows(count: number): Cypress.Chainable<ValidationResult> {
    // The app pluralizes here, unlike the text area's "<n> characters".
    const unit = count === 1 ? 'time' : 'times';
    return this.outputShows(
      this.locators.clickCounterOutput(),
      `Clicked ${count} ${unit}`,
      'click counter',
    );
  }

  checkboxOutputShows(checked: boolean): Cypress.Chainable<ValidationResult> {
    const expected = checked ? 'Checked' : 'Unchecked';
    return this.outputShows(
      this.locators.checkboxOutput(),
      `${OUTPUT_PREFIX}${expected}`,
      'checkbox',
    );
  }

  radioOutputShows(option: RadioOption): Cypress.Chainable<ValidationResult> {
    return this.outputShows(
      this.locators.radioOutput(),
      `${SELECTED_PREFIX}${RADIO_LABELS[option]}`,
      'radio group',
    );
  }

  /** Expects labels in the order the options were checked — the app lists them in click order. */
  notificationOutputShows(
    checkedInOrder: readonly NotificationOption[],
  ): Cypress.Chainable<ValidationResult> {
    return this.selectionOutputShows(
      this.locators.multiCheckboxesOutput(),
      checkedInOrder.map((option) => NOTIFICATION_LABELS[option]),
      'multi checkboxes',
    );
  }

  /** The app lists selected departments in option order, whatever order they were picked in. */
  departmentOutputShows(
    selected: readonly DepartmentOption[],
  ): Cypress.Chainable<ValidationResult> {
    return this.selectionOutputShows(
      this.locators.multiSelectDropdownOutput(),
      DEPARTMENT_OPTIONS.filter((option) => selected.includes(option)),
      'multi select dropdown',
    );
  }

  searchResultsAre(expected: readonly string[]): Cypress.Chainable<ValidationResult> {
    return readTexts(this.locators.searchResultItems()).then((results) =>
      results.join(', ') === expected.join(', ')
        ? ValidationResult.ok(`search results are [${expected.join(', ')}]`)
        : ValidationResult.fail(
            `search results are [${results.join(', ')}], expected [${expected.join(', ')}]`,
          ),
    );
  }

  searchResultsHidden(): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.searchResultsListSelector()).then((exists) =>
      exists
        ? ValidationResult.fail('search results list is shown, expected it to be absent')
        : ValidationResult.ok('search results list is absent'),
    );
  }

  dropdownOutputShows(option: CountryOption): Cypress.Chainable<ValidationResult> {
    return this.outputShows(
      this.locators.dropdownOutput(),
      `${OUTPUT_PREFIX}${option}`,
      'dropdown',
    );
  }

  dropdownOutputShowsDefault(): Cypress.Chainable<ValidationResult> {
    return this.outputShows(
      this.locators.dropdownOutput(),
      `${OUTPUT_PREFIX}No option selected`,
      'dropdown',
    );
  }

  sliderOutputShows(value: number): Cypress.Chainable<ValidationResult> {
    return this.outputShows(this.locators.sliderOutput(), `Value: ${value}`, 'slider');
  }

  switchOutputShows(on: boolean): Cypress.Chainable<ValidationResult> {
    const expected = on ? 'On' : 'Off';
    return this.outputShows(
      this.locators.toggleSwitchOutput(),
      `${OUTPUT_PREFIX}${expected}`,
      'toggle switch',
    );
  }

  dateOutputShows(isoDate: string): Cypress.Chainable<ValidationResult> {
    return this.outputShows(this.locators.dateOutput(), `Selected date: ${isoDate}`, 'date input');
  }

  dateOutputShowsNone(): Cypress.Chainable<ValidationResult> {
    return this.outputShows(this.locators.dateOutput(), 'No date selected', 'date input');
  }

  textAreaOutputShowsCharacterCount(count: number): Cypress.Chainable<ValidationResult> {
    return this.outputShows(this.locators.textAreaOutput(), `${count} characters`, 'text area');
  }

  fileListShows(fileName: string): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.fileUploadItem(0)).then((text) =>
      text.includes(fileName)
        ? ValidationResult.ok(`file list shows "${fileName}"`)
        : ValidationResult.fail(`file list shows "${text}", expected it to include "${fileName}"`),
    );
  }

  fileListCleared(): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.fileUploadListSelector()).then((exists) =>
      exists
        ? ValidationResult.fail('file upload list is still shown after clearing')
        : ValidationResult.ok('file upload list is gone after clearing'),
    );
  }

  clearButtonShowsLabel(): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.fileUploadClearButton()).then((text) =>
      text === FILE_CLEAR_BUTTON_LABEL
        ? ValidationResult.ok(`clear button label is "${FILE_CLEAR_BUTTON_LABEL}"`)
        : ValidationResult.fail(
            `clear button label is "${text}", expected "${FILE_CLEAR_BUTTON_LABEL}"`,
          ),
    );
  }

  private selectionOutputShows(
    element: Element,
    labels: readonly string[],
    label: string,
  ): Cypress.Chainable<ValidationResult> {
    const expected =
      labels.length > 0 ? `${SELECTED_PREFIX}${labels.join(', ')}` : NOTHING_SELECTED;
    return this.outputShows(element, expected, label);
  }

  private outputShows(
    element: Element,
    expected: string,
    label: string,
  ): Cypress.Chainable<ValidationResult> {
    return readText(element).then((text) =>
      text === expected
        ? ValidationResult.ok(`${label} output shows "${expected}"`)
        : ValidationResult.fail(`${label} output shows "${text}", expected "${expected}"`),
    );
  }
}
