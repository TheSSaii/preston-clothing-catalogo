import { STORE } from "../config";
import { assetUrl } from "../lib/assets";
import { buildCatalogWhatsAppUrl } from "../lib/whatsapp";
import { ArrowUp, InstagramIcon, Sparkle, WhatsAppIcon } from "./Icons";

export function Footer() {
  const generalWhatsApp = buildCatalogWhatsAppUrl([]);

  return (
    <footer id="contacto" className="site-footer">
      <span className="footer-watermark" aria-hidden="true">
        Preston
      </span>
      <div className="footer-glow" aria-hidden="true" />

      <div className="shell footer-inner">
        <div className="footer-cta" data-reveal>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-num">03</span>
              <span>Hablemos</span>
            </p>
            <h2 className="footer-title">
              ¿Listo para <em>estrenar?</em>
            </h2>
          </div>

          <div className="footer-cta-side">
            <p>
              Escríbenos y te confirmamos tallas, disponibilidad y la forma de entrega o
              recogida. La conversación sigue directo por WhatsApp.
            </p>
            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src={assetUrl("/images/brand/logo-oficial.png")}
              alt="Preston Clothing"
              width={900}
              height={820}
              loading="lazy"
              decoding="async"
            />
            <p>
              Streetwear seleccionado a mano para quienes visten actitud. Sin filtros, sin
              intermediarios: directo de la vitrina a tu chat.
            </p>
          </div>

          <nav className="footer-col" aria-label="Enlaces del catálogo">
            <h3>Explora</h3>
            <a href="#catalogo">Catálogo</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#inicio" className="inline-flex items-center gap-2">
              Volver arriba
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </nav>

          <div className="footer-col">
            <h3>Contacto</h3>
            <a
              href={`https://wa.me/${STORE.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-mint" />
              {STORE.whatsappDisplay}
            </a>
            <a
              href={STORE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <InstagramIcon className="h-4 w-4 shrink-0 text-mint" />
              {STORE.handle}
            </a>
            <p className="footer-small">
              <Sparkle className="mr-1.5 inline h-2.5 w-2.5 text-acid" />
              Atención y coordinación de entregas por WhatsApp.
            </p>
          </div>
        </div>

        <p className="footer-small" style={{ maxWidth: "none", marginTop: "2rem" }}>
          Propuesta no oficial, sin afiliación con la marca; se retira a solicitud del negocio.
        </p>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Preston Clothing. Todos los derechos reservados.</p>
          <p>
            Catálogo informativo. Precios y disponibilidad se confirman por WhatsApp.
          </p>
        </div>
      </div>
    </footer>
  );
}
