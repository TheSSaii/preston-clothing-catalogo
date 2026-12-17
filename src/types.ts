export type ProductCategory = "camisetas" | "hoodies" | "pantalones" | "gorras";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  sizes: string[];
  price: number;
  imageUrl: string;
  imageSmallUrl: string;
  inStock: boolean;
  isNew: boolean;
  color: string;
  description: string;
}

/** Lo que se guarda en la bolsa de consulta. */
export interface ConsultationItem {
  productId: string;
  size: string;
  quantity: number;
}

/** Ítem de la bolsa ya cruzado con el inventario. */
export interface ResolvedConsultationItem {
  product: Product;
  size: string;
  quantity: number;
}
