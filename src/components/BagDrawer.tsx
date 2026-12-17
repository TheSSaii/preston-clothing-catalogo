import { useMemo } from "react";
import { CATEGORY_LABELS, STORE, formatPrice } from "../config";
import type { ConsultationApi } from "../hooks/useConsultation";
import { useDialog } from "../hooks/useDialog";
import { assetUrl } from "../lib/assets";
import { garmentsLabel, productSrcSet } from "../lib/format";
import { buildCatalogWhatsAppUrl } from "../lib/whatsapp";
import type { Product } from "../types";
import {
  ArrowRight,
  BagIcon,
  CloseIcon,
  MinusIcon,
  PlusIcon,
  TrashIcon,
  WhatsAppIcon,
} from "./Icons";

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  onBrowse: () => void;
  onViewProduct: (product: Product) => void;
  consultation: ConsultationApi;
}

export function BagDrawer({
  open,
  onClose,
  onBrowse,
  onViewProduct,
  consultation,
}: BagDrawerProps) {
  const panelRef = useDialog(open, onClose);
  const { resolvedItems, count, total, changeQuantity, removeItem, clear } = consultation;

  const whatsappHref = useMemo(
    () => buildCatalogWhatsAppUrl(resolvedItems),
    [resolvedItems],
  );

  if (!open) return null;

  return (
    <div className="dialog-layer dialog-layer-bag">
      <div
        className="dialog-backdrop"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      />

      <div
        ref={panelRef}
        className="bag-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bag-title"
        tabIndex={-1}
      >
        <div className="bag-head">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">Bag</span>
              <span>Bolsa de consulta</span>
            </p>
            <h2 id="bag-title" className="bag-title">
              Tu consulta <span>({count})</span>
            </h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Cerrar bolsa de consulta"
            data-autofocus
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {count === 0 ? (
          <div className="bag-empty">
            <span className="bag-empty-icon" aria-hidden="true">
              <BagIcon className="h-8 w-8" />
            </span>
            <h3>Tu bolsa está vacía</h3>
            <p>
              Agrega las prendas que te gusten, elige sus tallas y envíanos toda la
              consulta de una sola vez.
            </p>
            <button type="button" className="btn btn-primary" onClick={onBrowse}>
              Explorar el catálogo
              <ArrowRight className="h-[18px] w-[18px]" />
            </button>
          </div>
        ) : (
          <>
            <div className="bag-body">
              <div className="bag-list-head">
                <span>Prendas seleccionadas</span>
                <button type="button" className="bag-clear" onClick={clear}>
                  Vaciar bolsa
                </button>
              </div>

              <ul className="bag-list">
                {resolvedItems.map((item) => {
                  const { product, size, quantity } = item;
                  return (
                    <li key={`${product.id}-${size}`} className="bag-item">
                      <button
                        type="button"
                        className="bag-thumb"
                        onClick={() => onViewProduct(product)}
                        aria-label={`Ver detalle de ${product.name}`}
                      >
                        <img
                          src={assetUrl(product.imageSmallUrl)}
                          srcSet={productSrcSet(product)}
                          sizes="88px"
                          width={480}
                          height={600}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      </button>

                      <div className="bag-item-body">
                        <div className="bag-item-top">
                          <div className="min-w-0">
                            <p className="bag-item-meta">
                              {CATEGORY_LABELS[product.category]} · {product.id}
                            </p>
                            <h3 className="bag-item-name">{product.name}</h3>
                          </div>
                          <button
                            type="button"
                            className="bag-remove"
                            onClick={() => removeItem(product.id, size)}
                            aria-label={`Quitar ${product.name}, talla ${size}, de la consulta`}
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>

                        <p className="bag-item-size">
                          Talla <span>{size}</span> · {product.color}
                        </p>

                        <div className="bag-item-bottom">
                          <div
                            className="qty"
                            role="group"
                            aria-label={`Cantidad de ${product.name}, talla ${size}`}
                          >
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, size, -1)}
                              aria-label={
                                quantity === 1
                                  ? `Quitar ${product.name} de la consulta`
                                  : `Disminuir cantidad de ${product.name}`
                              }
                            >
                              <MinusIcon className="h-3.5 w-3.5" />
                            </button>
                            <span aria-live="polite">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => changeQuantity(product.id, size, 1)}
                              disabled={quantity >= STORE.maxQuantityPerItem}
                              aria-label={`Aumentar cantidad de ${product.name}`}
                            >
                              <PlusIcon className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          {STORE.showPrices ? (
                            <span className="bag-item-price">
                              {formatPrice(product.price * quantity)}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="bag-foot">
              {STORE.showPrices ? (
                <div className="bag-total">
                  <span>
                    Valor estimado <small>({garmentsLabel(count)})</small>
                  </span>
                  <strong>{formatPrice(total)}</strong>
                </div>
              ) : null}

              <p className="bag-note">
                Aún no estás comprando: por WhatsApp confirmamos tallas, disponibilidad y
                entrega o recogida.
              </p>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-wa"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Consultar por WhatsApp ({garmentsLabel(count)})
              </a>

              <button type="button" className="bag-continue" onClick={onClose}>
                Seguir viendo prendas
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
