# Preston Clothing — catálogo con consulta por WhatsApp

> Propuesta no oficial. Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa del catálogo de Preston Clothing](docs/preview.jpg)

Catálogo mobile-first para Preston Clothing (@preston_clothing_). El cliente elige prendas y tallas, arma una bolsa de consulta que se guarda en el dispositivo y envía la solicitud a WhatsApp con referencia, talla, cantidad y enlace a la foto.

- Demo: <https://thessaii.github.io/preston-clothing-catalogo/>
- Stack: React 19, Vite, TypeScript y Tailwind CSS 4
- Repositorio: <https://github.com/TheSSaii/preston-clothing-catalogo>

## Cómo correrlo

```bash
npm install
npm run dev
npm run build
npm run preview
npm run typecheck
```

## Arquitectura

- `src/data/products.json`: inventario. Campos obligatorios: `id`, `name`, `category`, `sizes`, `price`, `imageUrl`, `imageSmallUrl`, `inStock` e `isNew`. Opcionales: `color` y `description`.
- `src/config.ts`: nombre, Instagram, WhatsApp y opciones de tienda (`showPrices`, `maxQuantityPerItem`).
- `src/hooks/useConsultation.ts`: bolsa de consulta en `localStorage` (`preston-clothing:consulta:v1`); al cargar descarta prendas agotadas o tallas que ya no existen.
- `src/hooks/useDialog.ts`: foco atrapado, cierre con Escape y bloqueo de scroll para los modales.
- `src/lib/whatsapp.ts`: arma el mensaje con `window.location.origin` para que las fotos sean URLs públicas.
- `src/components/`: Header, Hero, Catalog, QuickView, BagDrawer y Footer.

## Decisiones clave

- Sin backend ni cuentas: el catálogo es estático y la conversación termina en WhatsApp.
- Los precios se pueden ocultar con `showPrices: false` o `VITE_SHOW_PRICES=false`; en ese caso se muestra "Precio por WhatsApp".
- Las imágenes se sirven desde rutas estables (`/images/products/...`) sin hash de Vite, para que los enlaces enviados por WhatsApp sigan funcionando después de cada despliegue.
- La bolsa guarda solo IDs, tallas y cantidades; se valida contra el inventario actual antes de usarla.
- El mensaje incluye enlaces a las fotos porque WhatsApp no adjunta archivos por URL.
- Los diálogos y la navegación por teclado se probaron con axe-core (0 violaciones en inicio, vista rápida y bolsa).
- Las fuentes van autoalojadas y las imágenes usan `srcset` de 480 y 960 px.

## Inventario y configuración

Para agregar una prenda, añade un objeto a `src/data/products.json` y las dos versiones de la foto en `public/images/products/` (480×600 y 960×1200). La grilla, los filtros, la bolsa y el mensaje se actualizan sin tocar componentes.

Categorías válidas: `camisetas`, `hoodies`, `pantalones` y `gorras`. El filtro "Nuevos ingresos" sale de `isNew`.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main` con `VITE_BASE_PATH=/preston-clothing-catalogo/`. Para Vercel, Netlify o dominio propio, compila sin esa variable (`npm run build`); las rutas se resuelven con `src/lib/assets.ts`. Si cambias de dominio, actualiza `canonical`, `og:url` y `og:image` en `index.html`.
