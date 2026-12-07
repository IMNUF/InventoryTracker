import { Product } from "../models/Product";

export type SortOrder = "asc" | "desc";

// [...PRODUCTS] MAKES A COPY, SO THE ORIGINAL ARRAY KEEPS ITS ORDER
export function sortByPrice(products: Product[], order: SortOrder = "asc"): Product[] {
  const direction = order === "asc" ? 1 : -1;
  return [...products].sort((a, b) => (a.price - b.price) * direction);
}

export function sortByName(products: Product[], order: SortOrder = "asc"): Product[] {
  const direction = order === "asc" ? 1 : -1;
  return [...products].sort((a, b) => a.name.localeCompare(b.name) * direction);
}