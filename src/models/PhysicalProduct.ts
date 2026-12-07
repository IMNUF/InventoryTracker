import { Product } from "./Product";
import { DiscountableProduct } from "./DiscountableProduct";

export class PhysicalProduct extends Product implements DiscountableProduct {
  static readonly TAX_RATE = 0.1;            // 10% TAX
  static readonly BULK_MIN_QUANTITY = 10;    // BULK DISCOUNT STARTS AT 10
  static readonly BULK_MIN_WEIGHT_KG = 20;   // OR WHEN THE ORDER WEIGHS 20KG OR MORE
  static readonly BULK_DISCOUNT_PERCENT = 10;

  constructor(
    sku: string,
    name: string,
    price: number,
    public readonly weight: number           // IN KILOGRAMS
  ) {
    super(sku, name, price);
  }

// GETTER IS USED LIKE A PROPERTY IN THIS CASE (product.formattedWeight)
  get formattedWeight(): string {
    return `${this.weight} kg`;
  }

// OVERRIDE: PHYSICAL PRODUCTS ADD 10% TAX
  getPriceWithTax(): number {
    return Product.roundMoney(this.price * (1 + PhysicalProduct.TAX_RATE));
  }

  //  FIRST CHALLENGE THE DiscountableProduct 
  applyDiscount(percent: number): number {
    if (percent < 0 || percent > 100) {
      throw new Error("Discount must be between 0 and 100 percent");
    }
    return Product.roundMoney(this.price * (1 - percent / 100));
  }

  //THIRD  CHALLENGE : BULK DISCOUNT ON QUANTITY OR TOTAL ORDER WEIGHT
  getBulkTotal(quantity: number): number {
    const qualifies =
      quantity >= PhysicalProduct.BULK_MIN_QUANTITY ||
      quantity * this.weight >= PhysicalProduct.BULK_MIN_WEIGHT_KG;

    const unitPrice = qualifies
      ? this.applyDiscount(PhysicalProduct.BULK_DISCOUNT_PERCENT)
      : this.price;

// TOTAL INCLUDING TAX FOR THE WHOLE ORDER
    return Product.roundMoney(unitPrice * quantity * (1 + PhysicalProduct.TAX_RATE));
  }

  // EXTEND THE PARENT'S DETAILS INSTEAD OF REWRITING THEM
  override displayDetails(): string {
    return `${super.displayDetails()} | Weight: ${this.formattedWeight}`;
  }
}