import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FilterId } from "./config";
import { PRODUCTS, PRODUCTS_BY_ID } from "./data";
import { useConsultation } from "./hooks/useConsultation";
import { buildCatalogWhatsAppUrl } from "./lib/whatsapp";
import type { Product } from "./types";
import { BagDrawer } from "./components/BagDrawer";
import { Catalog } from "./components/Catalog";
import { Footer } from "./components/Footer";
import { Header, Topbar } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowItWorks } from "./components/HowItWorks";
import { Marquee } from "./components/Marquee";
import { QuickView } from "./components/QuickView";
import { Toast, type ToastData } from "./components/Toast";
import { WhatsAppBar } from "./components/WhatsAppBar";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const [bagOpen, setBagOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [toast, setToast] = useState<ToastData | null>(null);
  const toastTimer = useRef<number | null>(null);

  const consultation = useConsultation();
  const { addItem: addConsultationItem, resolvedItems, count } = consultation;

  const featured = PRODUCTS_BY_ID.get("PC-001") ?? PRODUCTS[0];

  const whatsappHref = useMemo(
    () => buildCatalogWhatsAppUrl(resolvedItems),
    [resolvedItems],
  );

  /* Revela las secciones al hacer scroll (la cuadrícula de productos tiene su propia animación). */
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(
    () => () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    },
    [],
  );

  const dismissToast = useCallback(() => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const showToast = useCallback(
    (message: string, actionLabel?: string, onAction?: () => void) => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      const id = Date.now() + Math.random();
      setToast({ id, message, actionLabel, onAction });
      toastTimer.current = window.setTimeout(() => {
        setToast((current) => (current?.id === id ? null : current));
      }, 4200);
    },
    [],
  );

  const openBag = useCallback(() => {
    setQuickView(null);
    setBagOpen(true);
  }, []);

  const closeBag = useCallback(() => setBagOpen(false), []);
  const closeQuickView = useCallback(() => setQuickView(null), []);

  const openQuickView = useCallback((product: Product) => {
    setBagOpen(false);
    setQuickView(product);
  }, []);

  const handleShowNew = useCallback(() => {
    setActiveFilter("new");
    window.setTimeout(() => {
      document.getElementById("catalogo")?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }, 40);
  }, []);

  const handleBrowseFromBag = useCallback(() => {
    setBagOpen(false);
    window.setTimeout(() => {
      document.getElementById("catalogo")?.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start",
      });
    }, 120);
  }, []);

  const handleCardAdd = useCallback(
    (product: Product, size: string) => {
      const added = addConsultationItem(product.id, size);
      if (!added) return;
      showToast(
        `${product.name} · Talla ${size} se sumó a tu consulta.`,
        "Ver bolsa",
        openBag,
      );
    },
    [addConsultationItem, openBag, showToast],
  );

  const handleQuickAdd = useCallback(
    (product: Product, size: string) => {
      const added = addConsultationItem(product.id, size);
      if (!added) return;
      setQuickView(null);
      showToast(
        `${product.name} · Talla ${size} se sumó a tu consulta.`,
        "Ver bolsa",
        openBag,
      );
    },
    [addConsultationItem, openBag, showToast],
  );

  const handleToastAction = useCallback(() => {
    const action = toast?.onAction;
    dismissToast();
    action?.();
  }, [dismissToast, toast]);

  const toastForView = toast
    ? {
        ...toast,
        onAction: toast.actionLabel ? handleToastAction : undefined,
      }
    : null;

  return (
    <>
      <a className="skip-link" href="#catalogo">
        Saltar al catálogo
      </a>

      <Topbar />
      <Header bagCount={count} onOpenBag={openBag} onShowNew={handleShowNew} />

      <main id="contenido">
        <Hero featured={featured} onViewProduct={openQuickView} />
        <Marquee />
        <Catalog
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          onQuickView={openQuickView}
          onAdd={handleCardAdd}
        />
        <HowItWorks />
      </main>

      <Footer />

      <WhatsAppBar bagCount={count} href={whatsappHref} />

      <Toast toast={toastForView} onDismiss={dismissToast} />

      <BagDrawer
        open={bagOpen}
        onClose={closeBag}
        onBrowse={handleBrowseFromBag}
        onViewProduct={openQuickView}
        consultation={consultation}
      />

      <QuickView product={quickView} onClose={closeQuickView} onAdd={handleQuickAdd} />
    </>
  );
}
