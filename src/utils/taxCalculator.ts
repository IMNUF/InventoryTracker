import { Product } from "../models/Product";

// ACCEPTS ANY KIND OF PRODUCT AND RETURNS THE PRICE INCLUDING TAX.
// POLYMORPHISM - EACH PRODUCT DECIDES ITS OWN TAX RULE, HENCE  THIS FUNCTION NEVER CHANGES.

export function calculateTax(product: Product): number {
  return product.getPriceWithTax();
}