import '@testing-library/cypress/add-commands';
import { HomeCoordinator } from '../../src/framework/pages/home/home-coordinator';
import type { SiteSection } from '../../src/framework/pages/home/home-locators';
import { HomePage } from '../../src/framework/pages/home/home-page';

const SECTIONS_BEYOND_HOME: readonly SiteSection[] = ['Products', 'Forms', 'UI Elements'];

describe('Home & navigation', () => {
  let coordinator: HomeCoordinator;

  beforeEach(() => {
    coordinator = new HomeCoordinator(new HomePage());
  });

  for (const section of SECTIONS_BEYOND_HOME) {
    it(`Should show the ${section} section and mark it current When its nav button is clicked`, () => {
      coordinator.verifyNavButtonOpensSection(section);
    });
  }

  it('Should return to Home When the Home nav button is clicked from another section', () => {
    coordinator.verifyHomeNavButtonReturnsHomeFrom('Forms');
  });

  it('Should return to Home When the site brand is clicked from another section', () => {
    coordinator.verifyBrandReturnsHomeFrom('UI Elements');
  });

  it('Should show the Products section When "Open product manager" is clicked', () => {
    coordinator.verifyProductManagerButtonOpensProducts();
  });
});
