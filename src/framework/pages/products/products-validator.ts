import type { Element } from '../../base/i-page';
import { BaseValidator } from '../../base/base-validator';
import { elementExists } from '../../base/actions/element-exists';
import { getValue } from '../../base/actions/get-value';
import { readText } from '../../base/actions/read-text';
import { readTexts } from '../../base/actions/read-texts';
import { ValidationResult } from '../../base/validation-result';
import { PRODUCT_FIELDS, type ProductDetails } from './products-actor';
import type { ProductField, ProductsLocators } from './products-locators';

export const PRODUCT_MESSAGES = {
  nameRequired: 'Name is required.',
  skuRequired: 'SKU is required.',
  priceInvalid: 'Price must be a number greater than zero.',
  stockInvalid: 'Stock must be a whole number of zero or more.',
  duplicateSku: 'A product with this SKU already exists.',
  apiFailure: 'Simulated API failure. Disable "Simulate API errors" and try again.',
} as const;

const ADD_HEADING = 'Add a product';
const ADD_SUBMIT_LABEL = 'Add product';
const EDIT_SUBMIT_LABEL = 'Save changes';
const RETRY_LABEL = 'Try again';

/** How the table renders a product: blank category → "General", 0 stock → "Out of stock". */
function expectedRowCells(details: ProductDetails): string[] {
  const stock = Number(details.stock);
  return [
    details.name,
    details.sku,
    details.category.trim() === '' ? 'General' : details.category,
    `$${Number(details.price).toFixed(2)}`,
    stock === 0 ? 'Out of stock' : String(stock),
  ];
}

export class ProductsValidator extends BaseValidator<ProductsLocators> {
  productRowShows(details: ProductDetails): Cypress.Chainable<ValidationResult> {
    const expected = expectedRowCells(details);
    return readTexts(this.locators.productRowCells(details.name)).then((cells) =>
      cells.join(' | ') === expected.join(' | ')
        ? ValidationResult.ok(`row for "${details.name}" shows [${expected.join(' | ')}]`)
        : ValidationResult.fail(
            `row for "${details.name}" shows [${cells.join(' | ')}], expected [${expected.join(' | ')}]`,
          ),
    );
  }

  productCountIs(count: number): Cypress.Chainable<ValidationResult> {
    return readTexts(this.locators.productRows()).then((rows) =>
      rows.length === count
        ? ValidationResult.ok(`product table has ${count} rows`)
        : ValidationResult.fail(`product table has ${rows.length} rows, expected ${count}`),
    );
  }

  productAbsent(name: string): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.productRowSelector(name)).then((exists) =>
      exists
        ? ValidationResult.fail(`row for "${name}" is still in the table`)
        : ValidationResult.ok(`no row for "${name}" in the table`),
    );
  }

  fieldErrorShows(field: ProductField, message: string): Cypress.Chainable<ValidationResult> {
    return this.textIs(this.locators.productFieldError(field), message, `${field} error`);
  }

  fieldHasNoError(field: ProductField): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.productFieldErrorSelector(field)).then((exists) =>
      exists
        ? ValidationResult.fail(`${field} shows a validation error, expected none`)
        : ValidationResult.ok(`${field} has no validation error`),
    );
  }

  formErrorShows(message: string): Cypress.Chainable<ValidationResult> {
    return this.textIs(this.locators.formError(), message, 'form error');
  }

  formErrorAbsent(): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.formErrorSelector()).then((exists) =>
      exists
        ? ValidationResult.fail('form shows an API error, expected none')
        : ValidationResult.ok('form shows no API error'),
    );
  }

  formInAddMode(): Cypress.Chainable<ValidationResult> {
    return this.formModeIs(ADD_HEADING, ADD_SUBMIT_LABEL);
  }

  formInEditMode(name: string): Cypress.Chainable<ValidationResult> {
    return this.formModeIs(`Edit ${name}`, EDIT_SUBMIT_LABEL);
  }

  /** Price and stock are compared as numbers: the form shows 89.5 for a stored $89.50. */
  formFieldsShow(details: ProductDetails): Cypress.Chainable<ValidationResult> {
    return this.readFormValues().then((values) => {
      const matches = PRODUCT_FIELDS.every((field) =>
        field === 'price' || field === 'stock'
          ? Number(values[field]) === Number(details[field])
          : values[field] === details[field],
      );
      return matches
        ? ValidationResult.ok(`form is filled with ${JSON.stringify(details)}`)
        : ValidationResult.fail(
            `form holds ${JSON.stringify(values)}, expected ${JSON.stringify(details)}`,
          );
    });
  }

  formFieldsEmpty(): Cypress.Chainable<ValidationResult> {
    return this.readFormValues().then((values) =>
      PRODUCT_FIELDS.every((field) => values[field] === '')
        ? ValidationResult.ok('form fields are empty')
        : ValidationResult.fail(`form holds ${JSON.stringify(values)}, expected empty fields`),
    );
  }

  loadErrorShows(message: string): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.loadErrorStatus()).then((banner) =>
      readText(this.locators.retryLoadButton()).then((retryLabel) =>
        elementExists(this.locators.productTableSelector()).then((tableShown) =>
          banner.includes(message) && retryLabel === RETRY_LABEL && !tableShown
            ? ValidationResult.ok(
                `load error "${message}" shown with "${RETRY_LABEL}" and no table`,
              )
            : ValidationResult.fail(
                `load banner "${banner}" with retry "${retryLabel}" and table ${tableShown ? 'shown' : 'hidden'}, expected "${message}", "${RETRY_LABEL}" and no table`,
              ),
        ),
      ),
    );
  }

  confirmDialogAsksToDelete(details: ProductDetails): Cypress.Chainable<ValidationResult> {
    const expected = `Are you sure you want to delete "${details.name}" (${details.sku})? This cannot be undone.`;
    return readText(this.locators.confirmTitle()).then((title) =>
      readText(this.locators.confirmMessage()).then((message) =>
        title === 'Delete product' && message === expected
          ? ValidationResult.ok(`confirm dialog asks to delete "${details.name}"`)
          : ValidationResult.fail(
              `confirm dialog shows "${title}" / "${message}", expected "Delete product" / "${expected}"`,
            ),
      ),
    );
  }

  confirmDialogOpen(open: boolean): Cypress.Chainable<ValidationResult> {
    return elementExists(this.locators.confirmDialogSelector()).then((exists) =>
      exists === open
        ? ValidationResult.ok(`confirm dialog is ${open ? 'open' : 'closed'}`)
        : ValidationResult.fail(
            `confirm dialog is ${exists ? 'open' : 'closed'}, expected it ${open ? 'open' : 'closed'}`,
          ),
    );
  }

  confirmErrorShows(message: string): Cypress.Chainable<ValidationResult> {
    return this.textIs(this.locators.confirmError(), message, 'confirm dialog error');
  }

  private formModeIs(heading: string, submitLabel: string): Cypress.Chainable<ValidationResult> {
    return readText(this.locators.formHeading()).then((actualHeading) =>
      readText(this.locators.submitButton()).then((actualLabel) =>
        actualHeading === heading && actualLabel === submitLabel
          ? ValidationResult.ok(`form heading "${heading}" with "${submitLabel}" button`)
          : ValidationResult.fail(
              `form heading "${actualHeading}" with "${actualLabel}" button, expected "${heading}" with "${submitLabel}"`,
            ),
      ),
    );
  }

  private readFormValues(): Cypress.Chainable<ProductDetails> {
    const field = (name: ProductField) => getValue(this.locators.productField(name));
    return field('name').then((name) =>
      field('sku').then((sku) =>
        field('category').then((category) =>
          field('price').then((price) =>
            field('stock').then((stock) => ({ name, sku, category, price, stock })),
          ),
        ),
      ),
    );
  }

  private textIs(
    element: Element,
    expected: string,
    label: string,
  ): Cypress.Chainable<ValidationResult> {
    return readText(element).then((text) =>
      text === expected
        ? ValidationResult.ok(`${label} shows "${expected}"`)
        : ValidationResult.fail(`${label} shows "${text}", expected "${expected}"`),
    );
  }
}
