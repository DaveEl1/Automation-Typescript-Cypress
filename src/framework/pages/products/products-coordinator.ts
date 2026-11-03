import { BaseCoordinator } from '../../base/base-coordinator';
import type { ValidationResult } from '../../base/validation-result';
import { ProductsActor, SEED_PRODUCTS, type ProductDetails } from './products-actor';
import type { ProductsPage } from './products-page';
import { PRODUCT_MESSAGES, ProductsValidator } from './products-validator';

export class ProductsCoordinator extends BaseCoordinator<ProductsPage> {
  private readonly actor: ProductsActor;
  private readonly validator: ProductsValidator;

  constructor(page: ProductsPage) {
    super(page);
    this.actor = new ProductsActor(page.locators);
    this.validator = new ProductsValidator(page.locators);
  }

  open(): void {
    this.page.goToSection();
    this.actor.waitForProductsToLoad();
  }

  verifySeedProductsListed(products: readonly ProductDetails[] = SEED_PRODUCTS): void {
    this.open();
    this.expectValid(this.validator.productCountIs(products.length));
    for (const product of products) {
      this.expectValid(this.validator.productRowShows(product));
    }
  }

  verifyAddingProductAppendsRow(details: ProductDetails): void {
    this.open();
    this.actor.addProduct(details);
    this.expectValid(this.validator.formErrorAbsent());
    this.expectValid(this.validator.productRowShows(details));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length + 1));
  }

  verifyEmptySubmitShowsRequiredFieldErrors(): void {
    this.open();
    this.actor.submitProductForm();
    this.expectValid(this.validator.fieldErrorShows('name', PRODUCT_MESSAGES.nameRequired));
    this.expectValid(this.validator.fieldErrorShows('sku', PRODUCT_MESSAGES.skuRequired));
    this.expectValid(this.validator.fieldHasNoError('category'));
    this.expectValid(this.validator.fieldErrorShows('price', PRODUCT_MESSAGES.priceInvalid));
    this.expectValid(this.validator.fieldErrorShows('stock', PRODUCT_MESSAGES.stockInvalid));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length));
  }

  verifyInvalidPriceAndStockRejected(details: ProductDetails): void {
    this.open();
    this.actor.fillProductForm(details);
    this.actor.submitProductForm();
    this.expectValid(this.validator.fieldHasNoError('name'));
    this.expectValid(this.validator.fieldHasNoError('sku'));
    this.expectValid(this.validator.fieldErrorShows('price', PRODUCT_MESSAGES.priceInvalid));
    this.expectValid(this.validator.fieldErrorShows('stock', PRODUCT_MESSAGES.stockInvalid));
    this.expectValid(this.validator.productAbsent(details.name));
  }

  verifyDuplicateSkuRejected(details: ProductDetails): void {
    this.open();
    this.actor.addProduct(details);
    this.expectValid(this.validator.fieldErrorShows('sku', PRODUCT_MESSAGES.duplicateSku));
    this.expectValid(this.validator.productAbsent(details.name));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length));
  }

  verifyEditingProductUpdatesRow(original: ProductDetails, changes: Partial<ProductDetails>): void {
    this.open();
    this.actor.startEditing(original.name);
    this.expectValid(this.validator.formInEditMode(original.name));
    this.expectValid(this.validator.formFieldsShow(original));
    this.actor.fillProductForm(changes);
    this.actor.submitProductForm();
    this.actor.waitForSaveToFinish();
    this.expectValid(this.validator.productRowShows({ ...original, ...changes }));
    this.expectValid(this.validator.formInAddMode());
    this.expectValid(this.validator.formFieldsEmpty());
  }

  verifyCancellingEditKeepsRow(original: ProductDetails, changes: Partial<ProductDetails>): void {
    this.open();
    this.actor.startEditing(original.name);
    this.actor.fillProductForm(changes);
    this.actor.cancelForm();
    this.expectValid(this.validator.productRowShows(original));
    this.expectValid(this.validator.formInAddMode());
    this.expectValid(this.validator.formFieldsEmpty());
  }

  verifyDeletingProductRemovesRow(details: ProductDetails): void {
    this.open();
    this.actor.requestDelete(details.name);
    this.expectValid(this.validator.confirmDialogAsksToDelete(details));
    this.actor.confirmDelete();
    this.actor.waitForConfirmDialogToClose();
    this.expectValid(this.validator.productAbsent(details.name));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length - 1));
  }

  verifyCancellingDeleteKeepsRow(details: ProductDetails): void {
    this.open();
    this.actor.requestDelete(details.name);
    this.actor.cancelDelete();
    this.actor.waitForConfirmDialogToClose();
    this.expectValid(this.validator.productRowShows(details));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length));
  }

  verifyLoadErrorRecoversOnRetry(): void {
    this.open();
    this.actor.setApiErrors(true);
    this.actor.waitForLoadError();
    this.expectValid(this.validator.loadErrorShows(PRODUCT_MESSAGES.apiFailure));
    this.actor.retryLoading();
    this.actor.waitForLoadError();
    this.expectValid(this.validator.loadErrorShows(PRODUCT_MESSAGES.apiFailure));
    this.recoverFromApiErrors();
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length));
  }

  verifyAddFailureRecoversOnRetry(details: ProductDetails): void {
    this.open();
    this.actor.setApiErrors(true);
    this.actor.waitForLoadError();
    this.actor.addProduct(details);
    this.expectValid(this.validator.formErrorShows(PRODUCT_MESSAGES.apiFailure));
    this.recoverFromApiErrors();
    this.expectValid(this.validator.productAbsent(details.name));
    // The form keeps its values after the failed save, so resubmitting is enough.
    this.actor.submitProductForm();
    this.actor.waitForSaveToFinish();
    this.expectValid(this.validator.formErrorAbsent());
    this.expectValid(this.validator.productRowShows(details));
  }

  verifyEditFailureRecoversOnRetry(
    original: ProductDetails,
    changes: Partial<ProductDetails>,
  ): void {
    this.open();
    this.actor.startEditing(original.name);
    this.actor.setApiErrors(true);
    this.actor.waitForLoadError();
    this.actor.fillProductForm(changes);
    this.actor.submitProductForm();
    this.actor.waitForSaveToFinish();
    this.expectValid(this.validator.formErrorShows(PRODUCT_MESSAGES.apiFailure));
    this.expectValid(this.validator.formInEditMode(original.name));
    this.recoverFromApiErrors();
    this.expectValid(this.validator.productRowShows(original));
    this.actor.submitProductForm();
    this.actor.waitForSaveToFinish();
    this.expectValid(this.validator.productRowShows({ ...original, ...changes }));
  }

  verifyDeleteFailureKeepsRow(details: ProductDetails): void {
    this.open();
    this.actor.requestDelete(details.name);
    this.actor.setApiErrorsWhileDialogOpen(true);
    this.actor.confirmDelete();
    this.actor.waitForDeleteError();
    this.expectValid(this.validator.confirmErrorShows(PRODUCT_MESSAGES.apiFailure));
    this.expectValid(this.validator.confirmDialogOpen(true));
    this.actor.cancelDelete();
    this.actor.waitForConfirmDialogToClose();
    this.recoverFromApiErrors();
    this.expectValid(this.validator.productRowShows(details));
    this.expectValid(this.validator.productCountIs(SEED_PRODUCTS.length));
  }

  /** Turning errors off does not reload the list on its own; the user has to retry. */
  private recoverFromApiErrors(): void {
    this.actor.setApiErrors(false);
    this.actor.retryLoading();
    this.actor.waitForProductsToLoad();
  }

  private expectValid(result: Cypress.Chainable<ValidationResult>): void {
    result.should((value) => {
      expect(value.passed, value.message).to.equal(true);
    });
  }
}
