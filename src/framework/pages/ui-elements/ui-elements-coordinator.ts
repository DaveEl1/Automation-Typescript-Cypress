import { BaseCoordinator } from '../../base/base-coordinator';
import type { ValidationResult } from '../../base/validation-result';
import {
  COUNTRY_OPTIONS,
  PAGINATION_PAGE_COUNT,
  RADIO_OPTIONS,
  UPLOAD_FIXTURE_PATH,
  UiElementsActor,
  type CountryOption,
  type DepartmentOption,
  type ModalCloseMethod,
  type NotificationOption,
  type RadioOption,
  type TabOption,
} from './ui-elements-actor';
import type { UiElementsPage } from './ui-elements-page';
import { UiElementsValidator } from './ui-elements-validator';

function fileNameOf(filePath: string): string {
  return filePath.split(/[\\/]/).pop() ?? filePath;
}

export class UiElementsCoordinator extends BaseCoordinator<UiElementsPage> {
  private readonly actor: UiElementsActor;
  private readonly validator: UiElementsValidator;

  constructor(page: UiElementsPage) {
    super(page);
    this.actor = new UiElementsActor(page.locators);
    this.validator = new UiElementsValidator(page.locators);
  }

  open(): void {
    this.page.goToSection();
  }

  verifyTextFieldEchoesTypedText(text: string): void {
    this.open();
    this.actor.typeIntoTextField(text);
    this.expectValid(this.validator.textFieldOutputMatches(text));
  }

  verifyPasswordFieldMasksSecret(secret: string): void {
    this.open();
    this.actor.enterPassword(secret);
    this.expectValid(this.validator.passwordFieldMasksSecret());
  }

  verifyPasswordVisibilityToggles(secret: string): void {
    this.open();
    this.actor.enterPassword(secret);
    this.expectValid(this.validator.passwordVisibilityIs(false));
    this.actor.togglePasswordVisibility();
    this.expectValid(this.validator.passwordVisibilityIs(true));
    this.actor.togglePasswordVisibility();
    this.expectValid(this.validator.passwordVisibilityIs(false));
  }

  verifyClickCounterPluralizesCount(): void {
    this.open();
    this.expectValid(this.validator.clickCounterShows(0));
    this.actor.clickCounterButton();
    this.expectValid(this.validator.clickCounterShows(1));
    this.actor.clickCounterButton();
    this.expectValid(this.validator.clickCounterShows(2));
  }

  verifyMultiCheckboxesTrackSelections(options: readonly NotificationOption[]): void {
    this.open();
    const checked: NotificationOption[] = [];
    for (const option of options) {
      this.actor.setNotificationOption(option, true);
      checked.push(option);
      this.expectValid(this.validator.notificationOutputShows([...checked]));
    }
    for (const option of options) {
      this.actor.setNotificationOption(option, false);
      checked.shift();
      this.expectValid(this.validator.notificationOutputShows([...checked]));
    }
  }

  verifyMultiSelectTracksSelectedDepartments(departments: readonly DepartmentOption[]): void {
    this.open();
    this.actor.selectDepartments(departments);
    this.expectValid(this.validator.departmentOutputShows(departments));
    this.actor.clearDepartments();
    this.expectValid(this.validator.departmentOutputShows([]));
  }

  verifySearchShowsMatchingResults(term: string, expected: readonly string[]): void {
    this.open();
    this.actor.searchFor(term);
    this.expectValid(this.validator.searchResultsAre(expected));
  }

  verifySearchHidesResultsWhenNothingMatches(
    matchingTerm: string,
    matchingResults: readonly string[],
    unmatchedTerm: string,
  ): void {
    this.open();
    this.actor.searchFor(matchingTerm);
    this.expectValid(this.validator.searchResultsAre(matchingResults));
    this.actor.searchFor(unmatchedTerm);
    this.expectValid(this.validator.searchResultsHidden());
  }

  verifySearchHidesResultsWhenCleared(term: string, expected: readonly string[]): void {
    this.open();
    this.actor.searchFor(term);
    this.expectValid(this.validator.searchResultsAre(expected));
    this.actor.clearSearch();
    this.expectValid(this.validator.searchResultsHidden());
  }

  verifyCheckboxOutputTracksState(): void {
    this.open();
    this.actor.toggleCheckbox(false);
    this.expectValid(this.validator.checkboxOutputShows(false));
    this.actor.toggleCheckbox(true);
    this.expectValid(this.validator.checkboxOutputShows(true));
  }

  verifyRadioGroupTracksEachSelection(options: readonly RadioOption[] = RADIO_OPTIONS): void {
    this.open();
    for (const option of options) {
      this.actor.selectRadioOption(option);
      this.expectValid(this.validator.radioOutputShows(option));
    }
  }

  verifyDropdownTracksEachSelection(options: readonly CountryOption[] = COUNTRY_OPTIONS): void {
    this.open();
    for (const option of options) {
      this.actor.selectCountry(option);
      this.expectValid(this.validator.dropdownOutputShows(option));
    }
  }

  verifyDropdownResetsToDefault(): void {
    this.open();
    this.actor.selectCountry('US');
    this.expectValid(this.validator.dropdownOutputShows('US'));
    this.actor.resetDropdown();
    this.expectValid(this.validator.dropdownOutputShowsDefault());
  }

  verifySliderReflectsNewValue(value: number): void {
    this.open();
    this.actor.setSlider(value);
    this.expectValid(this.validator.sliderOutputShows(value));
  }

  verifySliderTracksBoundaryValues(min = 0, max = 100): void {
    this.open();
    for (const value of [min, max]) {
      this.actor.setSlider(value);
      this.expectValid(this.validator.sliderOutputShows(value));
    }
  }

  verifySwitchOutputTracksState(): void {
    this.open();
    this.actor.toggleSwitch(true);
    this.expectValid(this.validator.switchOutputShows(true));
    this.actor.toggleSwitch(false);
    this.expectValid(this.validator.switchOutputShows(false));
  }

  verifySwitchEndsOnAfterRapidToggles(): void {
    this.open();
    for (const state of [true, false, true]) {
      this.actor.toggleSwitch(state);
      this.expectValid(this.validator.switchOutputShows(state));
    }
  }

  verifyDateInputShowsSelectedDate(isoDate: string): void {
    this.open();
    this.actor.selectDate(isoDate);
    this.expectValid(this.validator.dateOutputShows(isoDate));
  }

  verifyDateInputClearsToDefault(isoDate = '2026-10-08'): void {
    this.open();
    this.actor.selectDate(isoDate);
    this.expectValid(this.validator.dateOutputShows(isoDate));
    this.actor.clearDate();
    this.expectValid(this.validator.dateOutputShowsNone());
  }

  verifySelectionControlsUpdateIndependently(
    country: CountryOption,
    sliderValue: number,
    switchOn: boolean,
  ): void {
    this.open();
    this.actor.selectCountry(country);
    this.actor.setSlider(sliderValue);
    this.actor.toggleSwitch(switchOn);
    this.expectValid(this.validator.dropdownOutputShows(country));
    this.expectValid(this.validator.sliderOutputShows(sliderValue));
    this.expectValid(this.validator.switchOutputShows(switchOn));
  }

  verifyTextAreaCountsTypedCharacters(text: string): void {
    this.open();
    this.actor.typeIntoTextArea(text);
    this.expectValid(this.validator.textAreaOutputShowsCharacterCount(text.length));
  }

  verifyTextAreaResetsCountWhenCleared(text = 'Sample message'): void {
    this.open();
    this.actor.typeIntoTextArea(text);
    this.expectValid(this.validator.textAreaOutputShowsCharacterCount(text.length));
    this.actor.clearTextArea();
    this.expectValid(this.validator.textAreaOutputShowsCharacterCount(0));
  }

  verifyUploadedFileAppearsInList(filePath = UPLOAD_FIXTURE_PATH): void {
    this.open();
    this.actor.attachFileToUpload(filePath);
    this.expectValid(this.validator.fileListShows(fileNameOf(filePath)));
    this.expectValid(this.validator.clearButtonShowsLabel());
  }

  verifyUploadedFileListClears(filePath = UPLOAD_FIXTURE_PATH): void {
    this.open();
    this.actor.attachFileToUpload(filePath);
    this.expectValid(this.validator.fileListShows(fileNameOf(filePath)));
    this.actor.clearUploadedFiles();
    this.expectValid(this.validator.fileListCleared());
  }

  verifyAccordionKeepsSinglePanelOpen(panels: readonly number[] = [1, 2]): void {
    this.open();
    this.expectValid(this.validator.accordionOpenPanelIs(0));
    for (const panel of panels) {
      this.actor.toggleAccordionPanel(panel);
      this.expectValid(this.validator.accordionOpenPanelIs(panel));
    }
  }

  verifyAccordionCollapsesOpenPanel(panel = 0): void {
    this.open();
    this.expectValid(this.validator.accordionOpenPanelIs(panel));
    this.actor.toggleAccordionPanel(panel);
    this.expectValid(this.validator.accordionOpenPanelIs(null));
  }

  verifyTabsShowSelectedContent(
    tabs: readonly TabOption[] = ['activity', 'settings', 'overview'],
  ): void {
    this.open();
    this.expectValid(this.validator.tabSelected('overview'));
    for (const tab of tabs) {
      this.actor.selectTab(tab);
      this.expectValid(this.validator.tabSelected(tab));
    }
  }

  verifyTableSortsByNameBothWays(): void {
    this.open();
    this.expectValid(this.validator.tableSortedBy('name', 'ascending'));
    this.actor.sortTableBy('name');
    this.expectValid(this.validator.tableSortedBy('name', 'descending'));
  }

  verifyTableSortsByPriceBothWays(): void {
    this.open();
    this.actor.sortTableBy('price');
    this.expectValid(this.validator.tableSortedBy('price', 'ascending'));
    this.actor.sortTableBy('price');
    this.expectValid(this.validator.tableSortedBy('price', 'descending'));
  }

  verifyPaginationStepsForwardAndBack(): void {
    this.open();
    this.expectValid(this.validator.paginationShowsPage(1));
    this.actor.goToNextPage();
    this.expectValid(this.validator.paginationShowsPage(2));
    this.expectValid(this.validator.paginationButtonsEnabled(true, true));
    this.actor.goToPreviousPage();
    this.expectValid(this.validator.paginationShowsPage(1));
  }

  verifyPaginationDisablesButtonsAtBoundaries(lastPage = PAGINATION_PAGE_COUNT): void {
    this.open();
    this.expectValid(this.validator.paginationShowsPage(1));
    this.expectValid(this.validator.paginationButtonsEnabled(false, true));
    this.actor.goToPage(lastPage);
    this.expectValid(this.validator.paginationShowsPage(lastPage));
    this.expectValid(this.validator.paginationButtonsEnabled(true, false));
  }

  verifyProgressRunsToCompletion(): void {
    this.open();
    this.actor.startProgress();
    this.expectValid(this.validator.progressRunning());
    this.actor.waitForProgressComplete();
    this.expectValid(this.validator.progressComplete());
  }

  verifyToastShowsMessage(message: string): void {
    this.open();
    this.expectValid(this.validator.toastOutputShowsDefault());
    this.actor.showToast();
    this.expectValid(this.validator.toastShows(message));
  }

  verifyModalClosesVia(method: ModalCloseMethod): void {
    this.open();
    this.expectValid(this.validator.modalIsOpen(false));
    this.actor.openModal();
    this.expectValid(this.validator.modalIsOpen(true));
    this.actor.closeModal(method);
    this.actor.waitForModalToClose();
    this.expectValid(this.validator.modalIsOpen(false));
  }

  verifyTooltipShowsWhileHovered(text: string): void {
    this.open();
    this.expectValid(this.validator.tooltipHidden());
    this.actor.hoverTooltipTrigger();
    this.expectValid(this.validator.tooltipShows(text));
    this.actor.unhoverTooltipTrigger();
    this.actor.waitForTooltipToClose();
    this.expectValid(this.validator.tooltipHidden());
  }

  verifyTooltipShowsWhileFocused(text: string): void {
    this.open();
    this.actor.focusTooltipTrigger();
    this.expectValid(this.validator.tooltipShows(text));
    this.actor.blurTooltipTrigger();
    this.actor.waitForTooltipToClose();
    this.expectValid(this.validator.tooltipHidden());
  }

  verifyStarRatingTracksSelection(ratings: readonly number[]): void {
    this.open();
    for (const rating of ratings) {
      this.actor.rateStars(rating);
      this.expectValid(this.validator.starRatingShows(rating));
    }
  }

  private expectValid(result: Cypress.Chainable<ValidationResult>): void {
    result.should((value) => {
      expect(value.passed, value.message).to.equal(true);
    });
  }
}
