import { BaseLocators } from '../../base/base-locators';

export type RadioValue = 'monthly' | 'quarterly' | 'annual';

const RADIO_TEST_IDS: Record<RadioValue, string> = {
  monthly: 'ui-radio-monthly',
  quarterly: 'ui-radio-quarterly',
  annual: 'ui-radio-annual',
};

export type NotificationValue = 'email' | 'sms' | 'push-notifications';

export type TabValue = 'overview' | 'activity' | 'settings';

export type SortableColumn = 'name' | 'price';

const TABLE_COLUMN_POSITIONS: Record<SortableColumn, number> = {
  name: 1,
  price: 3,
};

export class UiElementsLocators extends BaseLocators {
  textFieldInput() {
    return this.page.getByTestId('ui-text-field');
  }

  textFieldOutput() {
    return this.page.getByTestId('ui-output-text-field');
  }

  passwordField() {
    return this.page.getByTestId('ui-password-input');
  }

  passwordToggleVisibility() {
    return this.page.getByTestId('ui-password-toggle-visibility');
  }

  clickCounterButton() {
    return this.page.getByTestId('ui-click-counter-button');
  }

  clickCounterOutput() {
    return this.page.getByTestId('ui-click-counter-output');
  }

  checkbox() {
    return this.page.getByTestId('ui-single-checkbox');
  }

  checkboxOutput() {
    return this.page.getByTestId('ui-output-single-checkbox');
  }

  multiCheckbox(value: NotificationValue) {
    return this.page.getByTestId(`ui-multi-checkbox-${value}`);
  }

  multiCheckboxesOutput() {
    return this.page.getByTestId('ui-multi-checkboxes-output');
  }

  radioOption(value: RadioValue) {
    return this.page.getByTestId(RADIO_TEST_IDS[value]);
  }

  radioOutput() {
    return this.page.getByTestId('ui-radio-group-output');
  }

  dropdown() {
    return this.page.getByTestId('ui-single-dropdown');
  }

  dropdownOutput() {
    return this.page.getByTestId('ui-output-single-dropdown');
  }

  multiSelectDropdown() {
    return this.page.getByTestId('ui-multi-select-dropdown');
  }

  multiSelectDropdownOutput() {
    return this.page.getByTestId('ui-multi-select-dropdown-output');
  }

  searchInput() {
    return this.page.getByTestId('ui-search-input');
  }

  searchResultItems() {
    return this.page.get(`${this.searchResultsListSelector()} > li`);
  }

  searchResultsListSelector() {
    return '[data-testid="ui-search-results"]';
  }

  slider() {
    return this.page.getByTestId('ui-slider');
  }

  sliderOutput() {
    return this.page.getByTestId('ui-slider-output');
  }

  toggleSwitch() {
    return this.page.getByTestId('ui-toggle-switch');
  }

  toggleSwitchOutput() {
    return this.page.getByTestId('ui-output-toggle-switch');
  }

  dateInput() {
    return this.page.getByTestId('ui-date-input');
  }

  dateOutput() {
    return this.page.getByTestId('ui-date-output');
  }

  textArea() {
    return this.page.getByTestId('ui-text-area');
  }

  textAreaOutput() {
    return this.page.getByTestId('ui-text-area-output');
  }

  fileUploadInput() {
    return this.page.getByTestId('ui-file-upload');
  }

  fileUploadItem(index: number) {
    return this.page.getByTestId(`ui-file-upload-item-${index}`);
  }

  fileUploadClearButton() {
    return this.page.getByTestId('ui-file-upload-clear-button');
  }

  fileUploadListSelector() {
    return '[data-testid="ui-file-upload-list"]';
  }

  accordionHeader(index: number) {
    return this.page.getByTestId(`ui-accordion-header-${index}`);
  }

  accordionHeaders() {
    return this.page.get('[data-testid^="ui-accordion-header-"]');
  }

  /** Panels are only rendered while expanded; omit the index to match any panel. */
  accordionContentSelector(index?: number) {
    return index === undefined
      ? '[data-testid^="ui-accordion-content-"]'
      : `[data-testid="ui-accordion-content-${index}"]`;
  }

  tab(value: TabValue) {
    return this.page.getByTestId(`ui-tab-${value}`);
  }

  tabs() {
    return this.page.get('[role="tablist"] > [role="tab"]');
  }

  tabsOutput() {
    return this.page.getByTestId('ui-tabs-output');
  }

  tableSortButton(column: SortableColumn) {
    return this.page.getByTestId(`ui-data-table-sort-${column}`);
  }

  tableHeader(column: SortableColumn) {
    return this.page.get(`th:has([data-testid="ui-data-table-sort-${column}"])`);
  }

  tableColumnCells(column: SortableColumn) {
    return this.page.get(
      `[data-testid^="ui-data-table-row-"] > td:nth-child(${TABLE_COLUMN_POSITIONS[column]})`,
    );
  }

  paginationPreviousButton() {
    return this.page.getByTestId('ui-pagination-prev-button');
  }

  paginationNextButton() {
    return this.page.getByTestId('ui-pagination-next-button');
  }

  paginationPage(page: number) {
    return this.page.getByTestId(`ui-pagination-page-${page}`);
  }

  paginationOutput() {
    return this.page.getByTestId('ui-pagination-output');
  }

  progressBar() {
    return this.page.getByTestId('ui-progress-bar');
  }

  progressValue() {
    return this.page.getByTestId('ui-progress-value');
  }

  progressStartButton() {
    return this.page.getByTestId('ui-progress-start-button');
  }

  toastButton() {
    return this.page.getByTestId('ui-toast-button');
  }

  /** The toast has no test id; role="alert" has no accessible name, so match by role attribute. */
  toast() {
    return this.page.get('[role="alert"]');
  }

  toastOutput() {
    return this.page.getByTestId('ui-output-toast');
  }

  modalOpenButton() {
    return this.page.getByTestId('ui-modal-open-button');
  }

  modalDialog() {
    return this.page.getByTestId('ui-modal-dialog');
  }

  modalOverlay() {
    return this.page.getByTestId('ui-modal-overlay');
  }

  modalCloseButton() {
    return this.page.getByTestId('ui-modal-close-button');
  }

  modalDialogSelector() {
    return '[data-testid="ui-modal-dialog"]';
  }

  documentBody() {
    return this.page.get('body');
  }

  tooltipTrigger() {
    return this.page.getByTestId('ui-tooltip-trigger');
  }

  /** The tooltip has no test id or role; it is only rendered while the trigger is hovered or focused. */
  tooltip() {
    return this.page.get(this.tooltipSelector());
  }

  tooltipSelector() {
    return '.tooltip-wrapper .tooltip';
  }

  star(rating: number) {
    return this.page.getByTestId(`ui-star-${rating}`);
  }

  stars() {
    return this.page.get('[data-testid^="ui-star-"]');
  }

  starRatingOutput() {
    return this.page.getByTestId('ui-output-star-rating');
  }
}
