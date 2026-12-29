import type { Element } from '../../base/i-page';
import { BaseActor } from '../../base/base-actor';
import { clearField } from '../../base/actions/clear-field';
import { click } from '../../base/actions/click';
import { setChecked } from '../../base/actions/toggle';
import { typeText } from '../../base/actions/type-text';
import { waitForAbsent, waitForEnabled, waitForVisible } from '../../base/actions/wait';
import type { ProductField, ProductsLocators } from './products-locators';

/** Form values as typed; strings so tests can enter invalid input such as "-5" or "1.5". */
export interface ProductDetails {
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: string;
}

export const PRODUCT_FIELDS: readonly ProductField[] = [
  'name',
  'sku',
  'category',
  'price',
  'stock',
];

export const SEED_PRODUCTS: readonly ProductDetails[] = [
  { name: 'Wireless Mouse', sku: 'WM-001', category: 'Accessories', price: '24.99', stock: '120' },
  {
    name: 'Mechanical Keyboard',
    sku: 'MK-014',
    category: 'Accessories',
    price: '89.50',
    stock: '35',
  },
  { name: 'USB-C Cable (2 m)', sku: 'UC-2M', category: 'Cables', price: '12.00', stock: '300' },
  { name: 'Laptop Stand', sku: 'LS-100', category: 'Furniture', price: '45.00', stock: '0' },
];

export class ProductsActor extends BaseActor<ProductsLocators> {
  /**
   * A failed reload keeps the last loaded table on screen, so the table alone does not prove
   * success. Check it first: the error banner is also absent while the reload is still running.
   */
  waitForProductsToLoad(): void {
    waitForVisible(this.locators.productTable());
    waitForAbsent(this.locators.loadErrorStatus());
  }

  fillProductForm(details: Partial<ProductDetails>): void {
    for (const field of PRODUCT_FIELDS) {
      const value = details[field];
      if (value !== undefined) {
        this.enterValue(this.locators.productField(field), value);
      }
    }
  }

  submitProductForm(): void {
    click(this.locators.submitButton());
  }

  /** Saving (add or edit) disables the submit button until the mock API answers. */
  waitForSaveToFinish(): void {
    waitForEnabled(this.locators.submitButton());
  }

  addProduct(details: ProductDetails): void {
    this.fillProductForm(details);
    this.submitProductForm();
    this.waitForSaveToFinish();
  }

  startEditing(name: string): void {
    click(this.locators.editButtonFor(name));
  }

  cancelForm(): void {
    click(this.locators.cancelButton());
  }

  requestDelete(name: string): void {
    click(this.locators.deleteButtonFor(name));
  }

  confirmDelete(): void {
    click(this.locators.confirmActionButton());
  }

  cancelDelete(): void {
    click(this.locators.confirmCancelButton());
  }

  waitForConfirmDialogToClose(): void {
    waitForAbsent(this.locators.confirmDialog());
  }

  waitForDeleteError(): void {
    waitForVisible(this.locators.confirmError());
  }

  setApiErrors(enabled: boolean): void {
    setChecked(this.locators.simulateErrorsToggle(), enabled);
  }

  /**
   * The delete dialog's overlay covers the toggle, but the dialog does not trap focus, so a
   * keyboard user can still reach it; force stands in for that keyboard path.
   */
  setApiErrorsWhileDialogOpen(enabled: boolean): void {
    setChecked(this.locators.simulateErrorsToggle(), enabled, { force: true });
  }

  waitForLoadError(): void {
    waitForVisible(this.locators.loadErrorStatus());
  }

  retryLoading(): void {
    click(this.locators.retryLoadButton());
  }

  private enterValue(element: Element, value: string): void {
    // cy.type() rejects empty strings, so a blank value means "clear the field".
    if (value === '') {
      clearField(element);
    } else {
      typeText(element, value);
    }
  }
}
