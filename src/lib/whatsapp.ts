import { STORE } from "../config";
import type { ResolvedConsultationItem } from "../types";
import { absoluteAssetUrl } from "./assets";

/** Convierte una ruta pública (/images/...) en una URL absoluta que WhatsApp pueda visitar. */
export function toAbsoluteUrl(path: string): string {
  return absoluteAssetUrl(path);
}

/**
 * Plantilla de consulta para WhatsApp.
 * Incluye nombre, talla, referencia y la URL pública de la foto para que
 * WhatsApp pueda generar la vista previa de cada prenda.
 */
export function buildConsultationMessage(items: ResolvedConsultationItem[]): string {
  const lines = items.map((item, index) => {
    const quantity = item.quantity > 1 ? ` x${item.quantity}` : "";
    return `${index + 1}. *${item.product.name}* - Talla: ${item.size}${quantity} (Ref: ${item.product.id}) -> Ver foto: ${toAbsoluteUrl(item.product.imageUrl)}`;
  });

  return [
    "¡Hola Preston Clothing! 👋 Me interesa consultar disponibilidad de estas prendas que vi en su catálogo web:",
    ...lines,
    "¿Las tienen disponibles para entrega/recogida?",
  ].join("\n");
}

/** Mensaje para cuando la persona todavía no ha agregado prendas a su consulta. */
export function buildGeneralMessage(): string {
  return "¡Hola Preston Clothing! 👋 Vi su catálogo web y quiero consultar la disponibilidad de sus prendas. ¿Me ayudan con más información?";
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildCatalogWhatsAppUrl(items: ResolvedConsultationItem[]): string {
  return buildWhatsAppUrl(
    items.length > 0 ? buildConsultationMessage(items) : buildGeneralMessage(),
  );
}
