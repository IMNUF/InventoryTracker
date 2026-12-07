export interface DiscountableProduct {
// PERCENT HERE IS A NUMBER LIKE 50 FOR 50% OFF; WHICH RETURNS THE NEW PRICE
  applyDiscount(percent: number): number;
}

// TYPE GUARD: LETS TYPESCRIPT (AND US) CHECK IF A PRODUCT CAN BE DISCOUNTED
export function isDiscountable(product: unknown): product is DiscountableProduct {
  return (
    typeof product === "object" &&
    product !== null &&
    typeof (product as DiscountableProduct).applyDiscount === "function"
  );
}