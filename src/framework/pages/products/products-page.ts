import type { IPage } from '../../base/i-page';
import { BasePage } from '../../base/base-page';
import { createPage } from '../../base/page-factory';
import { ProductsLocators } from './products-locators';

export class ProductsPage extends BasePage<ProductsLocators> {
  constructor(page: IPage = createPage(cy)) {
    super(page, new ProductsLocators(page));
  }

  protected sectionNavButtonName(): string {
    return 'Products';
  }
}
