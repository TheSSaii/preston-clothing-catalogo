/**
 * Rutas públicas respetando la base de Vite.
 * En desarrollo o en un dominio raíz BASE_URL es "/".
 * En GitHub Pages (subdirectorio) es, por ejemplo, "/preston-clothing-catalogo/".
 */
const rawBase = import.meta.env.BASE_URL || "/";

export const BASE_PATH = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

/** Convierte "/images/foo.jpg" en una ruta que funciona bajo cualquier base. */
export function assetUrl(path: string): string {
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  return `${BASE_PATH}${path.replace(/^\/+/, "")}`;
}

/** URL absoluta y pública (https://dominio/base/images/foo.jpg) para compartir en WhatsApp u OG. */
export function absoluteAssetUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  return `${origin}${assetUrl(path)}`;
}
