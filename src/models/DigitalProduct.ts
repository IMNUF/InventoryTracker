import { Product } from "./Product";

export class DigitalProduct extends Product {
  constructor(
    sku: string,
    name: string,
    price: number,
    public readonly fileSize: number         // IN MEGABYTES
  ) {
    super(sku, name, price);
  }

  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }

// OVERRIDE: DIGITAL PRODUCTS ARE NOT TAXED, SO THE FINAL PRICE IS THE PRICE
  getPriceWithTax(): number {
    return this.price;
  }

  override displayDetails(): string {
    return `${super.displayDetails()} | File size: ${this.formattedFileSize}`;
  }
}