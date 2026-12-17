import { useCallback, useEffect, useMemo, useState } from "react";
import { STORE } from "../config";
import { PRODUCTS_BY_ID } from "../data";
import type { ConsultationItem, ResolvedConsultationItem } from "../types";

const STORAGE_KEY = "preston-clothing:consulta:v1";

function sanitizeItems(raw: unknown): ConsultationItem[] {
  if (!Array.isArray(raw)) return [];

  const merged = new Map<string, ConsultationItem>();

  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const candidate = entry as Partial<ConsultationItem>;
    if (typeof candidate.productId !== "string" || typeof candidate.size !== "string") continue;

    const product = PRODUCTS_BY_ID.get(candidate.productId);
    if (!product || !product.inStock || !product.sizes.includes(candidate.size)) continue;

    const quantity = Math.min(
      STORE.maxQuantityPerItem,
      Math.max(1, Math.floor(Number(candidate.quantity) || 1)),
    );
    const key = `${candidate.productId}::${candidate.size}`;
    const existing = merged.get(key);
    merged.set(key, {
      productId: candidate.productId,
      size: candidate.size,
      quantity: existing
        ? Math.min(STORE.maxQuantityPerItem, existing.quantity + quantity)
        : quantity,
    });
  }

  return Array.from(merged.values());
}

function readStoredItems(): ConsultationItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return sanitizeItems(JSON.parse(stored));
  } catch {
    return [];
  }
}

const itemKey = (productId: string, size: string) => `${productId}::${size}`;

export interface ConsultationApi {
  items: ConsultationItem[];
  resolvedItems: ResolvedConsultationItem[];
  count: number;
  total: number;
  addItem: (productId: string, size: string, quantity?: number) => boolean;
  changeQuantity: (productId: string, size: string, delta: number) => void;
  removeItem: (productId: string, size: string) => void;
  clear: () => void;
}

export function useConsultation(): ConsultationApi {
  const [items, setItems] = useState<ConsultationItem[]>(readStoredItems);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // El navegador puede bloquear localStorage (modo privado). La bolsa sigue funcionando en memoria.
    }
  }, [items]);

  const addItem = useCallback((productId: string, size: string, quantity = 1) => {
    const product = PRODUCTS_BY_ID.get(productId);
    if (!product || !product.inStock || !product.sizes.includes(size)) return false;

    setItems((previous) => {
      const key = itemKey(productId, size);
      const existing = previous.find((item) => itemKey(item.productId, item.size) === key);
      if (existing) {
        return previous.map((item) =>
          itemKey(item.productId, item.size) === key
            ? {
                ...item,
                quantity: Math.min(STORE.maxQuantityPerItem, item.quantity + quantity),
              }
            : item,
        );
      }
      return [...previous, { productId, size, quantity: Math.min(STORE.maxQuantityPerItem, quantity) }];
    });

    return true;
  }, []);

  const changeQuantity = useCallback((productId: string, size: string, delta: number) => {
    const key = itemKey(productId, size);
    setItems((previous) =>
      previous.flatMap((item) => {
        if (itemKey(item.productId, item.size) !== key) return [item];
        const nextQuantity = Math.min(
          STORE.maxQuantityPerItem,
          Math.max(0, item.quantity + delta),
        );
        return nextQuantity === 0 ? [] : [{ ...item, quantity: nextQuantity }];
      }),
    );
  }, []);

  const removeItem = useCallback((productId: string, size: string) => {
    const key = itemKey(productId, size);
    setItems((previous) =>
      previous.filter((item) => itemKey(item.productId, item.size) !== key),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const resolvedItems = useMemo<ResolvedConsultationItem[]>(
    () =>
      items.flatMap((item) => {
        const product = PRODUCTS_BY_ID.get(item.productId);
        return product ? [{ product, size: item.size, quantity: item.quantity }] : [];
      }),
    [items],
  );

  const count = useMemo(
    () => resolvedItems.reduce((sum, item) => sum + item.quantity, 0),
    [resolvedItems],
  );

  const total = useMemo(
    () => resolvedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [resolvedItems],
  );

  return { items, resolvedItems, count, total, addItem, changeQuantity, removeItem, clear };
}
