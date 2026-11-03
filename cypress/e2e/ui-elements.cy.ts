import '@testing-library/cypress/add-commands';
import { MODAL_CLOSE_METHODS } from '../../src/framework/pages/ui-elements/ui-elements-actor';
import { UiElementsCoordinator } from '../../src/framework/pages/ui-elements/ui-elements-coordinator';
import { UiElementsPage } from '../../src/framework/pages/ui-elements/ui-elements-page';

describe('UI Elements', () => {
  let coordinator: UiElementsCoordinator;

  beforeEach(() => {
    coordinator = new UiElementsCoordinator(new UiElementsPage());
  });

  it('Should echo typed text in output box When typing into the text field', () => {
    coordinator.verifyTextFieldEchoesTypedText('Hello, Cypress!');
  });

  it('Should mask secret as bullets When entering a password', () => {
    coordinator.verifyPasswordFieldMasksSecret('s3cret!');
  });

  it('Should reveal then re-mask the password When the Show/Hide button is clicked twice', () => {
    coordinator.verifyPasswordVisibilityToggles('s3cret!');
  });

  it('Should pluralize the count only above one When the click counter is clicked twice', () => {
    coordinator.verifyClickCounterPluralizesCount();
  });

  it('Should track both states in output When toggling the checkbox off then on', () => {
    coordinator.verifyCheckboxOutputTracksState();
  });

  it('Should show each selected option label in output When selecting radio options A through C in turn', () => {
    coordinator.verifyRadioGroupTracksEachSelection();
  });

  it('Should list checked options then "Nothing selected" When notification checkboxes are checked then unchecked', () => {
    coordinator.verifyMultiCheckboxesTrackSelections(['email', 'push-notifications']);
  });

  it('Should list checked options in click order When checkboxes are checked out of page order', () => {
    coordinator.verifyMultiCheckboxesTrackSelections(['push-notifications', 'sms', 'email']);
  });

  it('Should list departments in option order then "Nothing selected" When multi-selecting then clearing', () => {
    coordinator.verifyMultiSelectTracksSelectedDepartments(['Sales', 'Engineering']);
  });

  it('Should show case-insensitive substring matches When searching for "AP"', () => {
    coordinator.verifySearchShowsMatchingResults('AP', ['Apple', 'Apricot', 'Grape']);
  });

  it('Should remove the results list When the search term matches nothing', () => {
    coordinator.verifySearchHidesResultsWhenNothingMatches(
      'ap',
      ['Apple', 'Apricot', 'Grape'],
      'xyz',
    );
  });

  it('Should remove the results list When the search input is cleared', () => {
    coordinator.verifySearchHidesResultsWhenCleared('cherry', ['Cherry']);
  });

  it('Should show the selected country in output When choosing each dropdown option in turn', () => {
    coordinator.verifyDropdownTracksEachSelection();
  });

  it('Should reset to "No option selected" When the dropdown is returned to its default', () => {
    coordinator.verifyDropdownResetsToDefault();
  });

  it('Should show the new value in output When the slider is moved to a mid-range position', () => {
    coordinator.verifySliderReflectsNewValue(75);
  });

  it('Should show each boundary value in output When the slider is set to its minimum then maximum', () => {
    coordinator.verifySliderTracksBoundaryValues();
  });

  it('Should track both states in output When toggling the switch on then off', () => {
    coordinator.verifySwitchOutputTracksState();
  });

  it('Should end "On" in output When the switch is rapidly toggled three times', () => {
    coordinator.verifySwitchEndsOnAfterRapidToggles();
  });

  it('Should show the chosen date in output When a date is picked from the date input', () => {
    coordinator.verifyDateInputShowsSelectedDate('2026-10-08');
  });

  it('Should reset to "No date selected" When the date input is cleared after picking a date', () => {
    coordinator.verifyDateInputClearsToDefault();
  });

  it('Should update each output independently When dropdown, slider and switch are changed together', () => {
    coordinator.verifySelectionControlsUpdateIndependently('India', 40, true);
  });

  it('Should show the typed character count in output When a message is entered into the text area', () => {
    coordinator.verifyTextAreaCountsTypedCharacters('Hello from the text area');
  });

  it('Should reset the character count to 0 When the text area is cleared', () => {
    coordinator.verifyTextAreaResetsCountWhenCleared();
  });

  it('Should list the attached file When a .txt fixture is uploaded', () => {
    coordinator.verifyUploadedFileAppearsInList();
  });

  it('Should remove the file listing When the clear button is clicked', () => {
    coordinator.verifyUploadedFileListClears();
  });

  it('Should keep only the clicked panel expanded When opening accordion panels in turn', () => {
    coordinator.verifyAccordionKeepsSinglePanelOpen();
  });

  it('Should collapse every panel When the open accordion header is clicked again', () => {
    coordinator.verifyAccordionCollapsesOpenPanel();
  });

  it('Should show the clicked tab content and mark it selected When switching between tabs', () => {
    coordinator.verifyTabsShowSelectedContent();
  });

  it('Should sort names A to Z by default then Z to A When the Name header is clicked', () => {
    coordinator.verifyTableSortsByNameBothWays();
  });

  it('Should sort prices low to high then high to low When the Price header is clicked twice', () => {
    coordinator.verifyTableSortsByPriceBothWays();
  });

  it('Should move to page 2 and back When clicking Next then Previous', () => {
    coordinator.verifyPaginationStepsForwardAndBack();
  });

  it('Should disable Previous on the first page and Next on the last When paging to the boundaries', () => {
    coordinator.verifyPaginationDisablesButtonsAtBoundaries();
  });

  it('Should disable Start while running then reach 100% and offer Restart When the progress bar is started', () => {
    coordinator.verifyProgressRunsToCompletion();
  });

  it('Should show the success toast and echo it in output When Show Toast is clicked', () => {
    coordinator.verifyToastShowsMessage('Success! Action completed.');
  });

  for (const method of MODAL_CLOSE_METHODS) {
    it(`Should close the modal When dismissed via ${method}`, () => {
      coordinator.verifyModalClosesVia(method);
    });
  }

  it('Should show the tooltip only while hovered When the trigger is hovered then left', () => {
    coordinator.verifyTooltipShowsWhileHovered('This is a tooltip');
  });

  it('Should show the tooltip only while focused When the trigger is focused then blurred', () => {
    coordinator.verifyTooltipShowsWhileFocused('This is a tooltip');
  });

  it('Should highlight stars up to the clicked one When rating 3 then 1', () => {
    coordinator.verifyStarRatingTracksSelection([3, 1]);
  });
});
