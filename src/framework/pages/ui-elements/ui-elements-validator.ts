import type { Element } from '../../base/i-page';
import { BaseValidator } from '../../base/base-validator';
import { elementExists } from '../../base/actions/element-exists';
import { getAttribute } from '../../base/actions/get-attribute';
import { readAttributes } from '../../base/actions/read-attributes';
import { readText } from '../../base/actions/read-text';
import { readTexts } from '../../base/actions/read-texts';
import { ValidationResult } from '../../base/validation-result';
import {
  DEPARTMENT_OPTIONS,
  NOTIFICATION_LABELS,
  PAGINATION_PAGE_COUNT,
  RADIO_LABELS,
  STAR_COUNT,
  TAB_OPTIONS,
  type CountryOption,
  type DepartmentOption,
  type NotificationOption,
  type RadioOption,
  type TabOption,
} from './ui-elements-actor';
import type { SortableColumn, UiElementsLocators } from './ui-elements-locators';

export type SortDirection = 'ascending' | 'descending';

const OUTPUT_PREFIX = 'Output: ';
const SELECTED_PREFIX = 'Selected: ';
const NOTHING_SELECTED = 'Nothing selected';
const FILE_CLEAR_BUTTON_LABEL = 'Clear files';
const PROGRESS_RESTART_LABEL = 'Restart';

const TAB_CONTENT: Record<TabOption, string> = {
  overview: 'A high-level summary of the dashboard.',
  activity: 'Recent activity: login, file upload, settings change.',
  settings: 'Configure your preferences here.',
};

function sortTableCells(
  column: SortableColumn,
  cells: readonly string[],
  direction: SortDirection,
): string[] {
  const price = (cell: string) => Number(cell.replace(/[^0-9.]/g, ''));
  const ascending = [...cells].sort((a, b) =>
    column === 'price' ? price(a) - price(b) : a.localeCompare(b),
  );
  return direction === 'ascending' ? ascending : ascending.reverse();
}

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

  /** Pass null to expect every panel collapsed. */
  accordionOpenPanelIs(index: number | null): Cypress.Chainable<ValidationResult> {
    const expectedPanel = index === null ? 'no panel' : `only panel ${index}`;
    return readAttributes(this.locators.accordionHeaders(), 'aria-expanded').then((expanded) => {
      const expectedExpanded = expanded.map((_, i) => String(i === index));
      return elementExists(this.locators.accordionContentSelector(index ?? undefined)).then(
        (panelShown) =>
          expanded.join() === expectedExpanded.join() && panelShown === (index !== null)
            ? ValidationResult.ok(`accordion has ${expectedPanel} expanded`)
            : ValidationResult.fail(
                `accordion aria-expanded is [${expanded.join(', ')}] with panel content ${panelShown ? 'shown' : 'absent'}, expected ${expectedPanel} expanded`,
              ),
      );
    });
  }

  tabSelected(tab: TabOption): Cypress.Chainable<ValidationResult> {
    const expectedSelected = TAB_OPTIONS.map((option) => String(option === tab));
    return readText(this.locators.tabsOutput()).then((text) =>
      readAttributes(this.locators.tabs(), 'aria-selected').then((selected) =>
        text === TAB_CONTENT[tab] && selected.join() === expectedSelected.join()
          ? ValidationResult.ok(`"${tab}" tab is selected and shows its content`)
          : ValidationResult.fail(
              `tabs aria-selected is [${selected.join(', ')}] with output "${text}", expected "${tab}" selected showing "${TAB_CONTENT[tab]}"`,
            ),
      ),
    );
  }

  tableSortedBy(
    column: SortableColumn,
    direction: SortDirection,
  ): Cypress.Chainable<ValidationResult> {
    return readTexts(this.locators.tableColumnCells(column)).then((cells) =>
      getAttribute(this.locators.tableHeader(column), 'aria-sort').then((ariaSort) => {
        const expected = sortTableCells(column, cells, direction);
        return cells.join() === expected.join() && ariaSort === direction
          ? ValidationResult.ok(`table is sorted by ${column} ${direction}`)
          : ValidationResult.fail(
              `${column} column is [${cells.join(', ')}] with aria-sort "${ariaSort}", expected [${expected.join(', ')}] with aria-sort "${direction}"`,
            );
      }),
    );
  }

  paginationShowsPage(page: number): Cypress.Chainable<ValidationResult> {
    const expected = `Page ${page} of ${PAGINATION_PAGE_COUNT}`;
    return readText(this.locators.paginationOutput()).then((text) =>
      getAttribute(this.locators.paginationPage(page), 'class').then((className) => {
        const isActive = (className ?? '').split(' ').includes('active');
        return text === expected && isActive
          ? ValidationResult.ok(`pagination shows "${expected}" with page ${page} active`)
          : ValidationResult.fail(
              `pagination shows "${text}" (page ${page} button ${isActive ? 'active' : 'not active'}), expected "${expected}" with page ${page} active`,
            );
      }),
    );
  }

  paginationButtonsEnabled(previous: boolean, next: boolean): Cypress.Chainable<ValidationResult> {
    const describe = (enabled: boolean) => (enabled ? 'enabled' : 'disabled');
    return getAttribute(this.locators.paginationPreviousButton(), 'disabled').then(
      (previousDisabled) =>
        getAttribute(this.locators.paginationNextButton(), 'disabled').then((nextDisabled) => {
          const actualPrevious = previousDisabled === null;
          const actualNext = nextDisabled === null;
          return actualPrevious === previous && actualNext === next
            ? ValidationResult.ok(`Previous is ${describe(previous)} and Next is ${describe(next)}`)
            : ValidationResult.fail(
                `Previous is ${describe(actualPrevious)} and Next is ${describe(actualNext)}, expected ${describe(previous)} / ${describe(next)}`,
              );
        }),
    );
  }

  progressRunning(): Cypress.Chainable<ValidationResult> {
    return getAttribute(this.locators.progressStartButton(), 'disabled').then((disabled) =>
      disabled !== null
        ? ValidationResult.ok('progress start button is disabled while running')
        : ValidationResult.fail(
            'progress start button is enabled, expected it disabled while running',
          ),
    );
  }

  progressComplete(): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.progressValue()).then((value) =>
      getAttribute(this.locators.progressBar(), 'aria-valuenow').then((valueNow) =>
        readText(this.locators.progressStartButton()).then((label) => {
          const passed = value === '100%' && valueNow === '100' && label === PROGRESS_RESTART_LABEL;
          return passed
            ? ValidationResult.ok(
                `progress shows 100% (aria-valuenow 100) and the button reads "${PROGRESS_RESTART_LABEL}"`,
              )
            : ValidationResult.fail(
                `progress shows "${value}" (aria-valuenow ${valueNow}) with button "${label}", expected 100% / 100 / "${PROGRESS_RESTART_LABEL}"`,
              );
        }),
      ),
    );
  }

  toastOutputShowsDefault(): Cypress.Chainable<ValidationResult> {
    return this.outputShows(this.locators.toastOutput(), `${OUTPUT_PREFIX}No toast shown`, 'toast');
  }

  toastShows(message: string): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.toast()).then((text) =>
      readText(this.locators.toastOutput()).then((output) =>
        text === message && output === `${OUTPUT_PREFIX}${message}`
          ? ValidationResult.ok(`toast and output show "${message}"`)
          : ValidationResult.fail(
              `toast shows "${text}" and output "${output}", expected "${message}" in both`,
            ),
      ),
    );
  }

  modalIsOpen(open: boolean): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.modalDialogSelector()).then((exists) =>
      exists === open
        ? ValidationResult.ok(`modal dialog is ${open ? 'open' : 'closed'}`)
        : ValidationResult.fail(
            `modal dialog is ${exists ? 'open' : 'closed'}, expected it ${open ? 'open' : 'closed'}`,
          ),
    );
  }

  tooltipShows(text: string): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.tooltip()).then((actual) =>
      actual === text
        ? ValidationResult.ok(`tooltip shows "${text}"`)
        : ValidationResult.fail(`tooltip shows "${actual}", expected "${text}"`),
    );
  }

  tooltipHidden(): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.tooltipSelector()).then((exists) =>
      exists
        ? ValidationResult.fail('tooltip is shown, expected it to be removed')
        : ValidationResult.ok('tooltip is not rendered'),
    );
  }

  starRatingShows(rating: number): Cypress.Chainable<ValidationResult> {
    const unit = rating === 1 ? 'star' : 'stars';
    const expectedOutput = `${OUTPUT_PREFIX}${rating} ${unit}`;
    const expectedActive = Array.from({ length: STAR_COUNT }, (_, i) => i < rating);
    return readText(this.locators.starRatingOutput()).then((output) =>
      readAttributes(this.locators.stars(), 'class').then((classes) => {
        const active = classes.map((className) => (className ?? '').split(' ').includes('active'));
        return output === expectedOutput && active.join() === expectedActive.join()
          ? ValidationResult.ok(`star rating shows "${expectedOutput}" with ${rating} active`)
          : ValidationResult.fail(
              `star rating shows "${output}" with active [${active.join(', ')}], expected "${expectedOutput}" with the first ${rating} active`,
            );
      }),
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
