import { BaseLocators } from '../../base/base-locators';

export type RadioValue = 'monthly' | 'quarterly' | 'annual';

const RADIO_TEST_IDS: Record<RadioValue, string> = {
  monthly: 'ui-radio-monthly',
  quarterly: 'ui-radio-quarterly',
  annual: 'ui-radio-annual',
};

export type NotificationValue = 'email' | 'sms' | 'push-notifications';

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
}
