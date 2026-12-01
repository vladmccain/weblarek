import { IEvents } from '../base/Events';
import { IProduct } from '../../types/index';

export class ProductCatalog {
  private products: IProduct[] = [];
  private selectedProduct: IProduct | null = null;

  constructor(protected events: IEvents) {}

  setProducts(products: IProduct[]): void {
    this.products = products;
    this.events.emit('catalog:change');
  }

  getProducts(): IProduct[] {
    return this.products;
  }

  getProduct(id: string): IProduct | null {
    return this.products.find((product) => product.id === id) || null;
  }

  setSelectedProduct(product: IProduct): void {
    this.selectedProduct = product;
    this.events.emit('product:change');
  }

  getSelectedProduct(): IProduct | null {
    return this.selectedProduct;
  }
}