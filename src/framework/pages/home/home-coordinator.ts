import { BaseCoordinator } from '../../base/base-coordinator';
import { HomeActor } from './home-actor';
import type { SiteSection } from './home-locators';
import type { HomePage } from './home-page';
import { HomeValidator } from './home-validator';

export class HomeCoordinator extends BaseCoordinator<HomePage> {
  private readonly actor: HomeActor;
  private readonly validator: HomeValidator;

  constructor(page: HomePage) {
    super(page);
    this.actor = new HomeActor(page.locators);
    this.validator = new HomeValidator(page.locators);
  }

  open(): void {
    this.page.goToSection();
    this.expectSectionShown('Home');
  }

  verifyHomeLoads(): void {
    this.open();
  }

  verifyNavButtonOpensSection(section: SiteSection): void {
    this.open();
    this.actor.openSectionFromNav(section);
    this.expectSectionShown(section);
  }

  verifyHomeNavButtonReturnsHomeFrom(section: SiteSection): void {
    this.verifyNavButtonOpensSection(section);
    this.actor.openSectionFromNav('Home');
    this.expectSectionShown('Home');
  }

  verifyBrandReturnsHomeFrom(section: SiteSection): void {
    this.verifyNavButtonOpensSection(section);
    this.actor.clickBrand();
    this.expectSectionShown('Home');
  }

  verifyProductManagerButtonOpensProducts(): void {
    this.open();
    this.actor.openProductManager();
    this.expectSectionShown('Products');
  }

  private expectSectionShown(section: SiteSection): void {
    this.actor.waitForSection(section);
    this.expectValid(this.validator.sectionShown(section));
  }
}
