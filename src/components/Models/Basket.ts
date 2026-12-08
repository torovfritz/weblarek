import type { IProduct } from '../../types/index';

export class Basket {
  private items: IProduct[] = [];

  getItems(): IProduct[] {
    return this.items;
  }

  addItem(product: IProduct): void {
    if (!this.hasItem(product.id) && product.price !== null) {
      this.items.push(product);
    }
  }

  removeItem(product: IProduct): void {
    this.items = this.items.filter((prod) => prod.id !== product.id);
  }

  clear(): void {
    this.items.length = 0;
  }

  getTotal(): number {
    return this.items.reduce((acc, prod) => {
      if (prod.price !== null) {
        return acc + prod.price;
      }
      return acc;
    }, 0);
  }

  getCount(): number {
    return this.items.length;
  }

  hasItem(id: string): boolean {
    return this.items.some((prod) => prod.id === id);
  }
}
