import { STORE } from "../config";
import { assetUrl } from "../lib/assets";
import { BagIcon, InstagramIcon, Sparkle } from "./Icons";

interface HeaderProps {
  bagCount: number;
  onOpenBag: () => void;
  onShowNew: () => void;
}

export function Topbar() {
  return (
    <div className="topbar" role="region" aria-label="Información del drop">
      <div className="shell topbar-inner">
        <span className="hidden lg:inline">Preston Clothing®</span>
        <span className="topbar-mid">
          <Sparkle className="h-2 w-2 text-acid" />
          <span>
            Nuevo drop 026 disponible
            <span className="hidden sm:inline"> · Consulta por WhatsApp</span>
          </span>
          <Sparkle className="h-2 w-2 text-acid" />
        </span>
        <span className="hidden lg:inline">Sin registro · Atención real</span>
      </div>
    </div>
  );
}

export function Header({ bagCount, onOpenBag, onShowNew }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a href="#inicio" className="brand" aria-label="Preston Clothing, volver al inicio">
          <img
            src={assetUrl("/images/brand/logo-horizontal.png")}
            alt="Preston Clothing"
            width={1097}
            height={340}
            decoding="async"
          />
        </a>

        <nav className="header-nav" aria-label="Navegación principal">
          <a href="#catalogo" className="nav-link">
            Catálogo
          </a>
          <button type="button" className="nav-link" onClick={onShowNew}>
            Nuevos ingresos
          </button>
          <a href="#como-funciona" className="nav-link">
            Cómo funciona
          </a>
        </nav>

        <div className="header-actions">
          <a
            href={STORE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="header-ig"
            aria-label={`Instagram de Preston Clothing: ${STORE.handle}`}
          >
            <InstagramIcon className="h-4 w-4" />
            <span>{STORE.handle}</span>
          </a>

          <button type="button" className="bag-button" onClick={onOpenBag}>
            <BagIcon className="h-[18px] w-[18px]" />
            <span className="bag-word">Bolsa</span>
            <span className="bag-count">{bagCount}</span>
            <span className="sr-only">
              {bagCount === 1 ? "prenda seleccionada" : "prendas seleccionadas"}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
