import { BaseLocators } from '../../base/base-locators';

export type ProductField = 'name' | 'sku' | 'category' | 'price' | 'stock';

const PRODUCT_TABLE = '[data-testid="product-table"]';
const PRODUCT_FORM = '[data-testid="product-form"]';

export class ProductsLocators extends BaseLocators {
  simulateErrorsToggle() {
    return this.page.getByTestId('simulate-errors-toggle');
  }

  loadingStatus() {
    return this.page.getByTestId('products-status-loading');
  }

  loadErrorStatus() {
    return this.page.getByTestId('products-status-error');
  }

  retryLoadButton() {
    return this.page.getByTestId('retry-load-products');
  }

  productField(field: ProductField) {
    return this.page.getByTestId(`product-${field}`);
  }

  /** Validation messages have no test id; each is linked to its input via aria-describedby. */
  productFieldErrorSelector(field: ProductField) {
    return `#product-${field}-error`;
  }

  productFieldError(field: ProductField) {
    return this.page.get(this.productFieldErrorSelector(field));
  }

  /** API failures on save render as a role="alert" paragraph inside the form. */
  formError() {
    return this.page.get(this.formErrorSelector());
  }

  formErrorSelector() {
    return `${PRODUCT_FORM} [role="alert"]`;
  }

  formHeading() {
    return this.page.get(`${PRODUCT_FORM} h2`);
  }

  cancelButton() {
    return this.page.getByTestId('product-cancel');
  }

  submitButton() {
    return this.page.getByTestId('product-submit');
  }

  productTable() {
    return this.page.getByTestId('product-table');
  }

  productTableSelector() {
    return PRODUCT_TABLE;
  }

  productRows() {
    return this.page.get(`${PRODUCT_TABLE} tbody tr`);
  }

  /** Rows have no test id; match on the Name cell. Names used in tests must be unique on the page. */
  productRowSelector(name: string) {
    const escaped = name.replace(/"/g, '\\"');
    return `${PRODUCT_TABLE} tbody tr:has(> td:first-child:contains("${escaped}"))`;
  }

  /** Name, SKU, Category, Price and Stock cells, excluding the actions cell. */
  productRowCells(name: string) {
    return this.page.get(`${this.productRowSelector(name)} > td:not(.row-actions)`);
  }

  editButtonFor(name: string) {
    return this.page.get(`${this.productRowSelector(name)} [data-testid^="edit-product-"]`);
  }

  deleteButtonFor(name: string) {
    return this.page.get(`${this.productRowSelector(name)} [data-testid^="delete-product-"]`);
  }

  confirmDialog() {
    return this.page.getByTestId('confirm-dialog');
  }

  confirmDialogSelector() {
    return '[data-testid="confirm-dialog"]';
  }

  confirmTitle() {
    return this.page.getByTestId('confirm-title');
  }

  confirmMessage() {
    return this.page.getByTestId('confirm-message');
  }

  confirmActionButton() {
    return this.page.getByTestId('confirm-action');
  }

  confirmCancelButton() {
    return this.page.getByTestId('confirm-cancel');
  }

  confirmError() {
    return this.page.getByTestId('confirm-error');
  }
}
