import { useMemo, useState } from "react";
import { CATEGORY_LABELS, STORE, formatPrice } from "../config";
import { useDialog } from "../hooks/useDialog";
import { assetUrl } from "../lib/assets";
import { productSrcSet } from "../lib/format";
import { buildCatalogWhatsAppUrl } from "../lib/whatsapp";
import type { Product } from "../types";
import {
  BagIcon,
  CloseIcon,
  ShieldIcon,
  Sparkle,
  WhatsAppIcon,
} from "./Icons";

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, size: string) => void;
}

export function QuickView({ product, onClose, onAdd }: QuickViewProps) {
  const panelRef = useDialog(product !== null, onClose);
  const [selection, setSelection] = useState<{ id: string; size: string } | null>(null);

  const selectedSize = product
    ? selection?.id === product.id
      ? selection.size
      : (product.sizes[0] ?? "")
    : "";

  const links = useMemo(() => {
    if (!product) return { prefilled: "" };
    return {
      prefilled: buildCatalogWhatsAppUrl([
        {
          product,
          size: selectedSize || product.sizes[0] || "Ajustable",
          quantity: 1,
        },
      ]),
    };
  }, [product, selectedSize]);

  if (!product) return null;

  return (
    <div className="dialog-layer dialog-layer-quick">
      <div
        className="dialog-backdrop"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      />

      <div
        ref={panelRef}
        className="quick-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-title"
        tabIndex={-1}
      >
        <button
          type="button"
          className="icon-btn quick-close"
          onClick={onClose}
          aria-label="Cerrar vista rápida"
          data-autofocus
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="quick-media">
          <img
            src={assetUrl(product.imageUrl)}
            srcSet={productSrcSet(product)}
            sizes="(min-width: 768px) 500px, 100vw"
            width={960}
            height={1200}
            alt={`${product.name} en tono ${product.color.toLowerCase()}`}
            loading="eager"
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
        </div>

        <div className="quick-info">
          <p className="eyebrow">
            <span className="eyebrow-num">{CATEGORY_LABELS[product.category]}</span>
            <span>Ref. {product.id}</span>
          </p>

          <h2 id="quick-title" className="quick-title">
            {product.name}
          </h2>

          <p className="quick-desc">{product.description}</p>

          <dl className="quick-specs">
            <div>
              <dt>Color</dt>
              <dd>{product.color}</dd>
            </div>
            <div>
              <dt>Estado</dt>
              <dd className={product.inStock ? "text-mint" : "text-bone/55"}>
                {product.inStock ? "Disponible" : "Agotado"}
              </dd>
            </div>
            {STORE.showPrices ? (
              <div>
                <dt>Precio ref.</dt>
                <dd>
                  {formatPrice(product.price)} <span>COP</span>
                </dd>
              </div>
            ) : null}
          </dl>

          <div className="quick-sizes">
            <div className="quick-sizes-head">
              <span className="quick-label">Talla</span>
              <span className="quick-hint">
                {product.inStock ? "Selecciona la tuya" : "Sin unidades por ahora"}
              </span>
            </div>
            <div className="size-row size-row-quick" role="group" aria-label="Talla">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    className={`size-chip${active ? " is-active" : ""}`}
                    aria-pressed={active}
                    disabled={!product.inStock}
                    onClick={() => setSelection({ id: product.id, size })}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {product.inStock ? (
            <>
              <button
                type="button"
                className="btn btn-primary quick-add"
                onClick={() => onAdd(product, selectedSize)}
                disabled={!selectedSize}
              >
                <BagIcon className="h-[18px] w-[18px]" />
                Agregar a mi consulta
              </button>
              <a
                href={links.prefilled}
                target="_blank"
                rel="noopener noreferrer"
                className="quick-direct"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                O pregúntanos directo por esta prenda
              </a>
            </>
          ) : (
            <>
              <a
                href={links.prefilled}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary quick-add"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                Preguntar por reposición
              </a>
              <p className="quick-restock">
                Esta prenda está agotada por ahora. Escríbenos y te avisamos apenas vuelva
                a estar disponible.
              </p>
            </>
          )}

          <p className="quick-note">
            <ShieldIcon className="h-4 w-4 shrink-0 text-mint" />
            <span>
              Sin registro ni pagos en línea. La disponibilidad se confirma por WhatsApp.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
