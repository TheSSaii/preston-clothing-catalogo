import type { CSSProperties } from "react";
import { assetUrl } from "../lib/assets";
import type { Product } from "../types";
import { ArrowDown, ArrowUpRight, Sparkle } from "./Icons";

interface HeroProps {
  featured: Product;
  onViewProduct: (product: Product) => void;
}

const enter = (delay: number) => ({ "--enter-delay": `${delay}ms` }) as CSSProperties;

export function Hero({ featured, onViewProduct }: HeroProps) {
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-enter" style={enter(60)}>
            <Sparkle className="h-3 w-3 text-acid" />
            <span>Preston Clothing</span>
            <span className="eyebrow-sep" aria-hidden="true" />
            <span>Drop 026</span>
          </p>

          <h1 id="hero-title" className="hero-title hero-enter" style={enter(130)}>
            <span>La calle</span>
            <span>no pide</span>
            <span>
              <em>permiso.</em>
            </span>
          </h1>

          <p className="hero-lead hero-enter" style={enter(230)}>
            Streetwear sin filtro, escogido prenda por prenda. Elige tus tallas y
            consulta por WhatsApp.
          </p>

          <div className="hero-actions hero-enter" style={enter(310)}>
            <a href="#catalogo" className="btn btn-primary">
              Ver el catálogo
              <ArrowDown className="h-[18px] w-[18px]" />
            </a>
            <a href="#como-funciona" className="btn btn-ghost">
              Cómo funciona
              <span className="btn-ghost-dot" aria-hidden="true" />
            </a>
          </div>

          <p className="hero-note hero-enter" style={enter(380)}>
            <span className="status-dot" aria-hidden="true" />
            Sin registro. Sin pagos online. Solo tu consulta y nuestro WhatsApp.
          </p>
        </div>

        <div className="hero-visual hero-enter" style={enter(220)}>
          <span className="hero-outline" aria-hidden="true">
            026
          </span>

          <button
            type="button"
            className="hero-frame"
            onClick={() => onViewProduct(featured)}
          >
            <img
              className="hero-img"
              src={assetUrl(featured.imageUrl)}
              srcSet={`${assetUrl(featured.imageSmallUrl)} 480w, ${assetUrl(featured.imageUrl)} 960w`}
              sizes="(min-width: 1024px) 500px, (min-width: 640px) 440px, 92vw"
              width={960}
              height={1200}
              alt=""
              fetchPriority="high"
              decoding="async"
            />

            <span className="hero-pill">
              <span className="status-dot" aria-hidden="true" />
              Nuevo drop · 026
            </span>

            <span className="hero-caption">
              <span className="hero-caption-copy">
                <span className="hero-ref">Look 01 · Ref. {featured.id}</span>
                <span className="hero-name">{featured.name}</span>
              </span>
              <span className="hero-go" aria-hidden="true">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </span>
            <span className="sr-only">Abrir vista rápida</span>
          </button>
        </div>
      </div>
    </section>
  );
}
