import type { ProductCategory } from "./types";

/**
 * Configuración de la tienda.
 * Cambia `showPrices` a false (o define VITE_SHOW_PRICES=false al compilar)
 * si quieres ocultar los precios en todo el catálogo.
 */
export const STORE = {
  name: "Preston Clothing",
  handle: "@preston_clothing_",
  instagramUrl: "https://www.instagram.com/preston_clothing_/",
  whatsappNumber: "573207657691",
  whatsappDisplay: "+57 320 765 7691",
  currency: "COP",
  locale: "es-CO",
  showPrices: import.meta.env.VITE_SHOW_PRICES !== "false",
  maxQuantityPerItem: 10,
} as const;

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  camisetas: "Camisetas",
  hoodies: "Hoodies",
  pantalones: "Pantalones",
  gorras: "Gorras",
};

export type FilterId = "all" | "new" | ProductCategory;

export const FILTERS: ReadonlyArray<{ id: FilterId; label: string }> = [
  { id: "all", label: "Todos" },
  { id: "new", label: "Nuevos ingresos" },
  { id: "camisetas", label: "Camisetas" },
  { id: "hoodies", label: "Hoodies" },
  { id: "pantalones", label: "Pantalones" },
  { id: "gorras", label: "Gorras" },
];

const priceFormatter = new Intl.NumberFormat(STORE.locale, {
  style: "currency",
  currency: STORE.currency,
  maximumFractionDigits: 0,
});

/** Devuelve "$ 94.900" (con espacio fina de separación para que no se-partan las cifras). */
export function formatPrice(value: number): string {
  return priceFormatter.format(value).replace(/\u00a0/g, " ");
}
