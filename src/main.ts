import { Product } from "./models/Product";
import { PhysicalProduct } from "./models/PhysicalProduct";
import { DigitalProduct } from "./models/DigitalProduct";
import { isDiscountable } from "./models/DiscountableProduct";
import { calculateTax } from "./utils/taxCalculator";
import { sortByPrice, sortByName } from "./utils/sortProducts";

// ONE ARRAY, TWO KINDS OF PRODUCTS: ALLOWED BECAUSE BOTH ARE PRODUCTS
const inventory: Product[] = [
  new PhysicalProduct("SOCCER-101", "Nike Soccer Jersey", 85.99, 0.3),
  new PhysicalProduct("SOCCER-102", "Adidas Soccer Ball", 35.50, 0.45),
  new PhysicalProduct("SOCCER-103", "Soccer Goal Net", 120.00, 22),
  new DigitalProduct("DIG-201", "Soccer Coaching eBook", 19.99, 12.5),
  new DigitalProduct("DIG-202", "Football Manager Game License", 59.99, 850)
];

console.log("=== INVENTORY ===");
for (const product of inventory) {
// THIS CALLS ALL THE PRODUCT IN THE SAME MANNER BUT EACH CLASS ANSWERS IN ITS OWN WAY (POLYMORPHISM)
  console.log(product.displayDetails());
  console.log(`   Price with tax: $${calculateTax(product).toFixed(2)}`);
}

console.log("\n=== SORTED BY PRICE (low to high) ===");
sortByPrice(inventory).forEach((p) => console.log(`$${p.price.toFixed(2)}  ${p.name}`));

console.log("\n=== SORTED BY NAME (Z to A) ===");
sortByName(inventory, "desc").forEach((p) => console.log(p.name));

console.log("\n=== DISCOUNTS (challenge 1) ===");
for (const product of inventory) {
  if (isDiscountable(product)) {
    console.log(`${product.name}: 20% off -> $${product.applyDiscount(20).toFixed(2)}`);
  } else {
    console.log(`${product.name}: cannot be discounted`);
  }
}

console.log("\n=== BULK ORDERS (challenge 3) ===");
const hoodie = inventory[1] as PhysicalProduct;
const lamp = inventory[2] as PhysicalProduct;
console.log(`5 hoodies (small order):  $${hoodie.getBulkTotal(5).toFixed(2)} with tax`);
console.log(`12 hoodies (10+ units):   $${hoodie.getBulkTotal(12).toFixed(2)} with tax`);
console.log(`8 lamps (20 kg or more):  $${lamp.getBulkTotal(8).toFixed(2)} with tax`);