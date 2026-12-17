import type { Product } from "../types";
import rawProducts from "./products.json";

/**
 * Inventario del catálogo.
 * Edita `products.json` para agregar, quitar o actualizar prendas.
 */
export const PRODUCTS = rawProducts as Product[];

export const PRODUCTS_BY_ID = new Map(PRODUCTS.map((product) => [product.id, product]));
