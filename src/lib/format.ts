import type { Product } from "../types";
import { assetUrl } from "./assets";

export function productSrcSet(product: Product): string {
  return `${assetUrl(product.imageSmallUrl)} 480w, ${assetUrl(product.imageUrl)} 960w`;
}

/** "1 prenda" / "3 prendas" */
export function garmentsLabel(count: number): string {
  return `${count} ${count === 1 ? "prenda" : "prendas"}`;
}
