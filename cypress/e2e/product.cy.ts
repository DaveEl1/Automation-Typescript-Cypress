import '@testing-library/cypress/add-commands';
import {
  SEED_PRODUCTS,
  type ProductDetails,
} from '../../src/framework/pages/products/products-actor';
import { ProductsCoordinator } from '../../src/framework/pages/products/products-coordinator';
import { ProductsPage } from '../../src/framework/pages/products/products-page';

const DESK_LAMP: ProductDetails = {
  name: 'Desk Lamp',
  sku: 'DL-200',
  category: 'Lighting',
  price: '19.5',
  stock: '42',
};

const [WIRELESS_MOUSE, MECHANICAL_KEYBOARD, USB_C_CABLE, LAPTOP_STAND] = SEED_PRODUCTS;

describe('Products', () => {
  let coordinator: ProductsCoordinator;

  beforeEach(() => {
    coordinator = new ProductsCoordinator(new ProductsPage());
  });

  it('Should list the four seed products with formatted price and stock When the page loads', () => {
    coordinator.verifySeedProductsListed();
  });

  it('Should append a row with the entered values When a valid product is added', () => {
    coordinator.verifyAddingProductAppendsRow(DESK_LAMP);
  });

  it('Should show "General" and "Out of stock" When a product is added with no category and zero stock', () => {
    coordinator.verifyAddingProductAppendsRow({
      name: 'Spare Cable Tie',
      sku: 'CT-001',
      category: '',
      price: '3',
      stock: '0',
    });
  });

  it('Should flag name, SKU, price and stock but not category When the empty form is submitted', () => {
    coordinator.verifyEmptySubmitShowsRequiredFieldErrors();
  });

  it('Should reject the product When price is negative and stock is fractional', () => {
    coordinator.verifyInvalidPriceAndStockRejected({ ...DESK_LAMP, price: '-5', stock: '1.5' });
  });

  it('Should reject the product When its SKU already exists', () => {
    coordinator.verifyDuplicateSkuRejected({ ...DESK_LAMP, sku: WIRELESS_MOUSE.sku });
  });

  it('Should pre-fill the form and update the row When a product is edited and saved', () => {
    coordinator.verifyEditingProductUpdatesRow(MECHANICAL_KEYBOARD, { price: '99.95', stock: '7' });
  });

  it('Should leave the row unchanged and reset the form When an edit is cancelled', () => {
    coordinator.verifyCancellingEditKeepsRow(USB_C_CABLE, { name: 'Changed Cable' });
  });

  it('Should confirm by name and SKU then remove the row When a product is deleted', () => {
    coordinator.verifyDeletingProductRemovesRow(WIRELESS_MOUSE);
  });

  it('Should keep the row When the delete confirmation is cancelled', () => {
    coordinator.verifyCancellingDeleteKeepsRow(LAPTOP_STAND);
  });

  it('Should show a load error with retry and recover once errors are off When API errors are simulated', () => {
    coordinator.verifyLoadErrorRecoversOnRetry();
  });

  it('Should show an API error and add nothing until retried When adding with API errors on', () => {
    coordinator.verifyAddFailureRecoversOnRetry(DESK_LAMP);
  });

  it('Should keep the row unchanged until saved again When editing with API errors on', () => {
    coordinator.verifyEditFailureRecoversOnRetry(MECHANICAL_KEYBOARD, { price: '1.23' });
  });

  it('Should show the error in the dialog and keep the row When deleting with API errors on', () => {
    coordinator.verifyDeleteFailureKeepsRow(USB_C_CABLE);
  });
});
