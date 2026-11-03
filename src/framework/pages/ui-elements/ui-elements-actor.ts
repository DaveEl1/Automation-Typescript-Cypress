import { BaseActor } from '../../base/base-actor';
import { attachFile } from '../../base/actions/attach-file';
import { clearField } from '../../base/actions/clear-field';
import { click } from '../../base/actions/click';
import { selectOption } from '../../base/actions/select';
import { setValue } from '../../base/actions/set-value';
import { setChecked } from '../../base/actions/toggle';
import { typeText } from '../../base/actions/type-text';
import type { SortableColumn, UiElementsLocators } from './ui-elements-locators';

export const RADIO_OPTIONS = ['monthly', 'quarterly', 'annual'] as const;
export type RadioOption = (typeof RADIO_OPTIONS)[number];

export const RADIO_LABELS: Record<RadioOption, string> = {
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  annual: 'Annual',
};

export const NOTIFICATION_OPTIONS = ['email', 'sms', 'push-notifications'] as const;
export type NotificationOption = (typeof NOTIFICATION_OPTIONS)[number];

export const NOTIFICATION_LABELS: Record<NotificationOption, string> = {
  email: 'Email',
  sms: 'SMS',
  'push-notifications': 'Push notifications',
};

export const COUNTRY_OPTIONS = ['US', 'Canada', 'UK', 'India', 'Australia'] as const;
export type CountryOption = (typeof COUNTRY_OPTIONS)[number];

export const DEPARTMENT_OPTIONS = [
  'Accounting',
  'Engineering',
  'Marketing',
  'Sales',
  'Support',
] as const;
export type DepartmentOption = (typeof DEPARTMENT_OPTIONS)[number];

export const UPLOAD_FIXTURE_PATH = 'cypress/fixtures/upload-note.txt';

export const TAB_OPTIONS = ['overview', 'activity', 'settings'] as const;
export type TabOption = (typeof TAB_OPTIONS)[number];

export const PAGINATION_PAGE_COUNT = 7;

export class UiElementsActor extends BaseActor<UiElementsLocators> {
  typeIntoTextField(text: string): void {
    typeText(this.locators.textFieldInput(), text);
  }

  enterPassword(secret: string): void {
    typeText(this.locators.passwordField(), secret);
  }

  togglePasswordVisibility(): void {
    click(this.locators.passwordToggleVisibility());
  }

  clickCounterButton(times = 1): void {
    for (let i = 0; i < times; i++) {
      click(this.locators.clickCounterButton());
    }
  }

  toggleCheckbox(checked = true): void {
    setChecked(this.locators.checkbox(), checked);
  }

  setNotificationOption(option: NotificationOption, checked: boolean): void {
    setChecked(this.locators.multiCheckbox(option), checked);
  }

  selectRadioOption(option: RadioOption): void {
    click(this.locators.radioOption(option));
  }

  selectCountry(option: CountryOption): void {
    selectOption(this.locators.dropdown(), option);
  }

  resetDropdown(): void {
    selectOption(this.locators.dropdown(), '');
  }

  selectDepartments(departments: readonly DepartmentOption[]): void {
    selectOption(this.locators.multiSelectDropdown(), [...departments]);
  }

  clearDepartments(): void {
    selectOption(this.locators.multiSelectDropdown(), []);
  }

  searchFor(term: string): void {
    typeText(this.locators.searchInput(), term);
  }

  clearSearch(): void {
    clearField(this.locators.searchInput());
  }

  setSlider(value: number): void {
    setValue(this.locators.slider(), value);
  }

  toggleSwitch(on: boolean): void {
    setChecked(this.locators.toggleSwitch(), on, { force: true });
  }

  selectDate(isoDate: string): void {
    setValue(this.locators.dateInput(), isoDate);
  }

  clearDate(): void {
    setValue(this.locators.dateInput(), '');
  }

  typeIntoTextArea(text: string): void {
    typeText(this.locators.textArea(), text);
  }

  clearTextArea(): void {
    clearField(this.locators.textArea());
  }

  attachFileToUpload(filePath: string): void {
    attachFile(this.locators.fileUploadInput(), filePath);
  }

  clearUploadedFiles(): void {
    click(this.locators.fileUploadClearButton());
  }

  toggleAccordionPanel(index: number): void {
    click(this.locators.accordionHeader(index));
  }

  selectTab(tab: TabOption): void {
    click(this.locators.tab(tab));
  }

  sortTableBy(column: SortableColumn): void {
    click(this.locators.tableSortButton(column));
  }

  goToNextPage(): void {
    click(this.locators.paginationNextButton());
  }

  goToPreviousPage(): void {
    click(this.locators.paginationPreviousButton());
  }

  goToPage(page: number): void {
    click(this.locators.paginationPage(page));
  }
}
