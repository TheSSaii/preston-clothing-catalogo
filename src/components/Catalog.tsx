import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { CATEGORY_LABELS, FILTERS, STORE, formatPrice, type FilterId } from "../config";
import { PRODUCTS } from "../data";
import { assetUrl } from "../lib/assets";
import { productSrcSet } from "../lib/format";
import type { Product } from "../types";
import {
  ArrowUpRight,
  CheckIcon,
  PlusIcon,
  ShieldIcon,
  Sparkle,
} from "./Icons";

const FILTER_COUNTS: Record<FilterId, number> = {
  all: PRODUCTS.length,
  new: PRODUCTS.filter((product) => product.isNew).length,
  camisetas: PRODUCTS.filter((product) => product.category === "camisetas").length,
  hoodies: PRODUCTS.filter((product) => product.category === "hoodies").length,
  pantalones: PRODUCTS.filter((product) => product.category === "pantalones").length,
  gorras: PRODUCTS.filter((product) => product.category === "gorras").length,
};

function filterProducts(filter: FilterId): Product[] {
  if (filter === "all") return PRODUCTS;
  if (filter === "new") return PRODUCTS.filter((product) => product.isNew);
  return PRODUCTS.filter((product) => product.category === filter);
}

interface CatalogProps {
  activeFilter: FilterId;
  onFilterChange: (filter: FilterId) => void;
  onQuickView: (product: Product) => void;
  onAdd: (product: Product, size: string) => void;
}

interface ProductCardProps {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
  onAdd: (product: Product, size: string) => void;
}

function ProductCard({ product, index, onQuickView, onAdd }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] ?? "");
  const [justAdded, setJustAdded] = useState(false);
  const addedTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (addedTimer.current) window.clearTimeout(addedTimer.current);
    },
    [],
  );

  const handleAdd = () => {
    if (!product.inStock || !selectedSize) return;
    onAdd(product, selectedSize);
    setJustAdded(true);
    if (addedTimer.current) window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article
      className={`product-card group${product.inStock ? "" : " is-sold-out"}`}
      style={{ "--i": index } as CSSProperties}
    >
      <div className="product-media">
        <button
          type="button"
          className="product-media-btn"
          onClick={() => onQuickView(product)}
        >
          <img
            src={assetUrl(product.imageUrl)}
            srcSet={productSrcSet(product)}
            sizes="(min-width: 1024px) 31vw, 47vw"
            width={960}
            height={1200}
            alt={`${product.name} en tono ${product.color.toLowerCase()}`}
            loading="lazy"
            decoding="async"
          />

          {!product.inStock ? (
            <span className="badge badge-soldout">Agotado</span>
          ) : product.isNew ? (
            <span className="badge badge-new">
              <Sparkle className="h-2.5 w-2.5" />
              Nuevo
            </span>
          ) : null}

          <span className="media-arrow" aria-hidden="true">
            <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="media-quick" aria-hidden="true">
            Vista rápida
          </span>
        </button>
      </div>

      <div className="product-info">
        <div className="product-meta">
          <span className="truncate">
            {CATEGORY_LABELS[product.category]}
            <span className="hidden sm:inline"> · {product.color}</span>
          </span>
          <span className="product-ref">{product.id}</span>
        </div>

        <h3 className="product-name">
          <button type="button" onClick={() => onQuickView(product)}>
            {product.name}
          </button>
        </h3>

        <div className="product-price">
          {STORE.showPrices ? (
            <>
              <span className="price-value">{formatPrice(product.price)}</span>
              <span className="price-currency">COP</span>
            </>
          ) : (
            <span className="price-on-request">Precio por WhatsApp</span>
          )}
        </div>

        <div
          className="size-row size-row-card"
          role="group"
          aria-label={`Talla de ${product.name}`}
        >
          {product.sizes.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                className={`size-chip${active ? " is-active" : ""}`}
                aria-pressed={active}
                disabled={!product.inStock}
                onClick={() => setSelectedSize(size)}
              >
                {size}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className={`card-add${justAdded ? " is-added" : ""}`}
          onClick={handleAdd}
          disabled={!product.inStock || !selectedSize}
        >
          {product.inStock ? (
            <>
              {justAdded ? (
                <CheckIcon className="h-4 w-4 shrink-0" />
              ) : (
                <PlusIcon className="h-4 w-4 shrink-0" />
              )}
              <span>{justAdded ? "Agregado" : "Agregar a mi consulta"}</span>
            </>
          ) : (
            <span>Agotado por ahora</span>
          )}
        </button>
      </div>
    </article>
  );
}

export function Catalog({ activeFilter, onFilterChange, onQuickView, onAdd }: CatalogProps) {
  const filtered = useMemo(() => filterProducts(activeFilter), [activeFilter]);

  return (
    <section id="catalogo" className="catalog" aria-labelledby="catalog-title">
      <div className="shell">
        <header className="catalog-head" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">01</span>
              <span>Catálogo</span>
            </p>
            <h2 id="catalog-title" className="section-title">
              El <em>drop</em>
            </h2>
          </div>

          <div className="catalog-aside">
            <p>
              Prendas escogidas una por una. Toca una foto para ver el detalle o elige tu
              talla y súmala a la consulta.
            </p>
            <p className="catalog-count">
              <span className="text-mint">{String(filtered.length).padStart(2, "0")}</span>
              <span className="text-bone/60"> / {String(PRODUCTS.length).padStart(2, "0")}</span>{" "}
              prendas en vitrina
            </p>
          </div>
        </header>

        <div className="filter-wrap" data-reveal>
          <div className="filter-bar" role="group" aria-label="Filtrar prendas por categoría">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  className={`filter-tab${active ? " is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => onFilterChange(filter.id)}
                >
                  {filter.label}
                  <span className="filter-count" aria-hidden="true">
                    {FILTER_COUNTS[filter.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Mostrando {filtered.length} de {PRODUCTS.length} prendas.
        </p>

        {filtered.length > 0 ? (
          <div className="product-grid" key={activeFilter}>
            {filtered.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onQuickView={onQuickView}
                onAdd={onAdd}
              />
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <Sparkle className="h-6 w-6 text-mint" />
            <h3>Esta selección está vacía por ahora.</h3>
            <p>Pronto sumaremos nuevas prendas. Mientras tanto, mira todo lo disponible.</p>
            <button type="button" className="btn btn-primary" onClick={() => onFilterChange("all")}>
              Ver todo el catálogo
            </button>
          </div>
        )}

        <div className="catalog-foot">
          <p>
            <ShieldIcon className="h-4 w-4 text-mint" />
            <span>
              {STORE.showPrices
                ? "Precios de referencia en COP. Disponibilidad y entrega se confirman por WhatsApp."
                : "Los precios y la disponibilidad se confirman por WhatsApp."}
            </span>
          </p>
          <span className="hidden sm:inline">Toca una foto para abrir la vista rápida</span>
        </div>
      </div>
    </section>
  );
}
