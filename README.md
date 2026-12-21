# Preston Clothing — Catálogo Web

> **Propuesta no oficial.** Demo de portafolio sin afiliación con la marca; se retira a solicitud del negocio.

![Vista previa del catálogo de Preston Clothing](docs/preview.jpg)

Catálogo digital mobile-first para **Preston Clothing (@preston_clothing_)**: streetwear urbano, bolsa de consulta sin registro y envío de la solicitud directo a WhatsApp con foto, talla y referencia de cada prenda.

- **Demo en vivo:** <https://thessaii.github.io/preston-clothing-catalogo/>
- **Repositorio:** <https://github.com/TheSSaii/preston-clothing-catalogo>

> **Filosofía:** cero fricción. El cliente entra desde el link de Instagram, explora el drop, elige tallas, arma su consulta y la envía por WhatsApp. No hay cuentas, pasarelas de pago ni backend.

---

## 1. Identidad visual

La dirección de arte sale de las referencias de marca entregadas (foto de perfil, historias destacadas y publicaciones de `@preston_clothing_`):

| Rol | Color | Uso |
| --- | --- | --- |
| Tinta | `#090b0a` | Fondo principal |
| Carbón | `#141815` | Superficies, tarjetas, modales |
| Hueso | `#ece7db` | Texto principal y sección "Cómo funciona" |
| Menta Preston | `#86e0cf` | Acento de marca, CTAs y detalles (extraído del emblema) |
| Menta profundo | `#1f7667` | Acento sobre fondos claros |
| Ácido | `#dfe36d` | Guiño a los parches del drop; solo detalles |

- **Logo oficial:** el emblema, la palabra `PRESTON` y el trazo `Clothing` se extrajeron de la imagen de perfil y se limpiaron para tener fondo transparente (`public/images/brand/`). El lockup horizontal del header se recompuso con esas mismas piezas; el logo completo se usa en el footer.
- **Tipografías autoalojadas** (sin peticiones a Google Fonts): `Instrument Serif` para titulares, `Barlow Condensed` para etiquetas y botones, `DM Mono` para referencias/códigos y `Manrope` para texto corrido.
- **Tono:** editorial oscuro, grano sutil, líneas finas, numeración de sección, un bloque claro tipo papel que rompe el ritmo y un botón flotante de WhatsApp muy visible.

---

## 2. Stack y comandos

- **React 19 + Vite 8 + TypeScript + Tailwind CSS 4** (CSS-first, sin archivo de configuración de Tailwind).
- Datos estáticos en JSON (sin API ni base de datos).
- Fuentes e imágenes empaquetadas en el build; no hay dependencias de terceros en tiempo de ejecución.

```bash
npm install        # instalar dependencias
npm run dev        # servidor local (http://localhost:5173)
npm run build      # chequeo de tipos + build de producción en dist/
npm run preview    # probar el build de producción
npm run typecheck  # solo TypeScript
```

---

## 3. Inventario: `src/data/products.json`

Todo el catálogo vive en un único JSON fácil de editar. Para agregar, quitar o actualizar prendas solo se modifica ese archivo; la grilla, los filtros, los contadores, la bolsa y los mensajes de WhatsApp se actualizan solos.

```json
{
  "id": "PC-001",
  "name": "Camiseta Oversize Y/OUT Stars",
  "category": "camisetas",
  "sizes": ["S", "M", "L", "XL"],
  "price": 94900,
  "imageUrl": "/images/products/yout-star-tee-960.jpg",
  "imageSmallUrl": "/images/products/yout-star-tee-480.jpg",
  "inStock": true,
  "isNew": true,
  "color": "Café lavado",
  "description": "Camiseta oversize en tono café lavado..."
}
```

| Campo | Obligatorio | Descripción |
| --- | --- | --- |
| `id` | Sí | Referencia interna (`PC-001`). Se muestra en la tarjeta y viaja en el mensaje de WhatsApp. |
| `name` | Sí | Nombre visible de la prenda. |
| `category` | Sí | Una de: `camisetas`, `hoodies`, `pantalones`, `gorras`. |
| `sizes` | Sí | Array de tallas disponibles (`["S","M","L","XL"]`, `["Ajustable"]`, etc.). La primera aparece seleccionada por defecto. |
| `price` | Sí | Precio numérico en COP. Se formatea como `$ 94.900`. |
| `imageUrl` | Sí | URL pública de la foto grande (960 × 1200). **Debe ser accesible desde internet**: es la que se envía a WhatsApp. |
| `imageSmallUrl` | Sí | Versión de 480 × 600 usada en móvil y miniaturas (`srcset`). |
| `inStock` | Sí | `false` muestra la prenda como agotada, bloquea agregarla y habilita "Preguntar por reposición" en la vista rápida. |
| `isNew` | Sí | `true` la incluye en el filtro **Nuevos ingresos** y muestra el sello `NUEVO`. |
| `color`, `description` | Recomendados | Se muestran en la vista rápida y en la bolsa. |

**Imágenes de producto:** van en `public/images/products/`. Para cada prenda nueva usa un nombre en minúsculas con guiones (`mi-prenda-960.jpg` y `mi-prenda-480.jpg`). Las URLs públicas (`/images/products/...`) no llevan hash de Vite a propósito, para que el enlace de la foto siga funcionando en WhatsApp después de cada build.

Las fotos actuales del catálogo son las referencias entregadas, recortadas a 4:5 y optimizadas en dos tamaños (480 px y 960 px de ancho, JPEG progresivo). Cuando la tienda tenga fotos propias en mayor resolución, basta con reemplazar los archivos manteniendo los mismos nombres.

---

## 4. Configuración de tienda

En `src/config.ts`:

```ts
export const STORE = {
  name: "Preston Clothing",
  handle: "@preston_clothing_",
  instagramUrl: "https://www.instagram.com/preston_clothing_/",
  whatsappNumber: "573207657691",
  whatsappDisplay: "+57 320 765 7691",
  currency: "COP",
  locale: "es-CO",
  showPrices: import.meta.env.VITE_SHOW_PRICES !== "false",
  maxQuantityPerItem: 10,
};
```

- **Ocultar precios:** cambia `showPrices` a `false` en `src/config.ts` o compila con `VITE_SHOW_PRICES=false`. Se ocultan en tarjetas, vista rápida, bolsa y total; en su lugar aparece "Precio por WhatsApp". El mensaje de WhatsApp nunca incluye precios.
- **WhatsApp:** `whatsappNumber` está en formato internacional sin `+` ni espacios (`573207657691`). El enlace generado es `https://wa.me/573207657691?text=...`.
- **Categorías y filtros:** las etiquetas y el orden de las pestañas están en `CATEGORY_LABELS` y `FILTERS`. "Nuevos ingresos" es un filtro derivado de `isNew`, no una categoría del inventario.
- **Cantidad máxima por línea:** `maxQuantityPerItem` (por defecto 10).

---

## 5. Flujo de consulta y WhatsApp

1. Cada tarjeta permite elegir talla con un toque (la primera está preseleccionada) y pulsar **Agregar a mi consulta**. Se puede sumar la misma prenda en tallas distintas o aumentar cantidades en la bolsa.
2. La bolsa se guarda en `localStorage` (`preston-clothing:consulta:v1`) y se valida contra el inventario al cargar: si una prenda se marca agotada o cambia de tallas, se descarta automáticamente.
3. El botón flotante fijo **“Consultar disponibilidad por WhatsApp (X prendas)”** y el botón de la bolsa abren WhatsApp con esta plantilla:

```text
¡Hola Preston Clothing! 👋 Me interesa consultar disponibilidad de estas prendas que vi en su catálogo web:
1. *Camiseta Oversize Y/OUT Stars* - Talla: M (Ref: PC-001) -> Ver foto: https://tu-dominio.com/images/products/yout-star-tee-960.jpg
2. *Hoodie Oakley Essential Negro* - Talla: S (Ref: PC-002) -> Ver foto: https://tu-dominio.com/images/products/oakley-hoodie-960.jpg
¿Las tienen disponibles para entrega/recogida?
```

- Si una línea tiene cantidad mayor a 1, se agrega ` xN` después de la talla (ej. `Talla: M x2`).
- La URL de la foto se construye con `window.location.origin` + `product.imageUrl` (`src/lib/whatsapp.ts`). Por eso el catálogo debe estar desplegado con HTTPS y servir las imágenes públicamente para que WhatsApp muestre la tarjeta con la foto.
- Con la bolsa vacía (0 prendas), el botón flotante abre un chat general: *"¡Hola Preston Clothing! 👋 Vi su catálogo web y quiero consultar la disponibilidad de sus prendas..."*.
- La vista rápida ofrece además "O pregúntanos directo por esta prenda" (mensaje con una sola prenda) y, si está agotada, "Preguntar por reposición".

> **Nota:** WhatsApp no permite adjuntar archivos binarios por URL; por eso el mensaje incluye el enlace público directo a la foto de cada prenda. WhatsApp suele desplegar la vista previa del primer enlace; el resto queda como enlaces clicables.

---

## 6. Experiencia y detalles implementados

- **Header sticky** con logo oficial, navegación desktop, acceso directo a "Nuevos ingresos" y botón de bolsa con contador.
- **Hero editorial** con look destacado clickeable (abre la vista rápida), titular responsivo, CTAs y nota de "sin registro / sin pagos online".
- **Marquesina** de marca y **grilla 2 columnas en móvil / 3 en escritorio** con fotos 4:5, badges (`NUEVO`, `AGOTADO`), referencia, precio, tallas y botón de agregar.
- **Filtros por categoría** con conteos y desplazamiento horizontal en móvil (sin recargar).
- **Vista rápida** en modal (sheet en móvil, diálogo de dos columnas en escritorio) con descripción, color, estado, tallas y CTAs.
- **Bolsa de consulta** en drawer lateral: cantidades, eliminar, vaciar, total estimado (si los precios están visibles) y CTA a WhatsApp.
- **Toast** de confirmación con acceso a la bolsa.
- **Bloque "Cómo funciona"** en tono hueso con los tres pasos.
- **Footer** con logo completo, enlaces, contacto y CTA general.
- **Persistencia** de la bolsa en el dispositivo, sin registro.

### Accesibilidad y rendimiento

- Contraste de texto verificado con axe-core (0 violaciones en home, vista rápida y bolsa, en móvil y escritorio).
- Diálogos con `role="dialog"`, `aria-modal`, bloqueo de scroll, foco atrapado, cierre con `Escape`/backdrop y devolución del foco al elemento que los abrió.
- Navegación por teclado, `:focus-visible`, skip link y etiquetas ARIA en botones icónicos.
- `prefers-reduced-motion` desactiva marquesina, animaciones de entrada y scroll suave.
- Imágenes lazy (`loading="lazy"` excepto el hero), `srcset` 480/960, `decoding="async"`, hero con `fetchpriority="high"` y precarga; fuentes locales con `font-display: swap`.

---

## 7. Estructura del proyecto

```text
├── index.html                  # Meta tags, OG/Twitter, manifest, preload del hero
├── public/
│   ├── images/
│   │   ├── brand/              # Logo oficial, emblema, lockup horizontal, iconos
│   │   ├── products/           # Fotos 480w y 960w por prenda
│   │   └── og-cover.jpg        # Imagen para compartir en redes (1200×630)
│   ├── icons/                  # Iconos PWA
│   ├── favicon.* / apple-touch-icon.png
│   ├── site.webmanifest
│   └── robots.txt
├── src/
│   ├── App.tsx                 # Estado y orquestación de bolsa, vista rápida, filtros y toast
│   ├── config.ts               # Configuración de tienda, formato de precio y filtros
│   ├── types.ts                # Tipos de producto y consulta
│   ├── data/
│   │   ├── products.json       # 👈 Inventario editable
│   │   └── index.ts
│   ├── hooks/
│   │   ├── useConsultation.ts  # Bolsa + localStorage + validación de stock
│   │   └── useDialog.ts        # Foco, Escape, scroll lock y focus trap
│   ├── lib/
│   │   ├── assets.ts           # Rutas de imagen con soporte de base path (GitHub Pages)
│   │   ├── whatsapp.ts         # Plantilla y URLs absolutas de wa.me
│   │   └── format.ts           # srcSet y etiquetas
│   ├── components/             # Header, Hero, Catalog, BagDrawer, QuickView, etc.
│   ├── index.css               # Tailwind + sistema visual completo
│   └── main.tsx
├── .github/workflows/deploy.yml # Build + publicación automática en GitHub Pages
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 8. Despliegue

La demo está publicada con **GitHub Pages** mediante el workflow `.github/workflows/deploy.yml`: cada push a `main` (o una ejecución manual desde Actions) compila con `VITE_BASE_PATH=/preston-clothing-catalogo/` y publica `dist/`.

- **URL:** <https://thessaii.github.io/preston-clothing-catalogo/>
- **Repo:** <https://github.com/TheSSaii/preston-clothing-catalogo>
- **Build local equivalente:** `VITE_BASE_PATH=/preston-clothing-catalogo/ npm run build`
- **Build para dominio raíz / Vercel / Netlify:** `npm run build` (sin `VITE_BASE_PATH`)
- **Node:** 20.19+ o 22.12+ (recomendado 22 LTS).

Para redesplegar:

```bash
git add .
git commit -m "cambios en el catálogo"
git push origin main
```

Notas de publicación:

1. El sitio ya está bajo **HTTPS** y las fotos son públicamente accesibles; el mensaje de WhatsApp usa URLs absolutas del tipo `https://thessaii.github.io/preston-clothing-catalogo/images/products/yout-star-tee-960.jpg`.
2. Si se conecta un dominio propio (ej. `prestonclothing.com`), actualiza `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`), cambia `VITE_BASE_PATH` a `/` en el workflow y agrega el dominio en GitHub Pages → Custom domain.
3. Si se publica en Vercel/Netlify con dominio raíz, no se necesita `VITE_BASE_PATH`; las rutas de imagen se resuelven con `src/lib/assets.ts`.

---

## 9. Notas del proyecto

- Los precios, nombres y descripciones son de referencia para la demo y se editan en `src/data/products.json`; la disponibilidad real se confirma siempre por WhatsApp.
- El catálogo actual usa las piezas visibles en las referencias de `@preston_clothing_`: camiseta Y/OUT Stars, hoodie y jogger Oakley, gorra trucker Flout Club, hoodie y gorra Nike Club, jogger Nike (agotado como ejemplo de estado), gorra Chenille Bone y camiseta Backprint Concrete.
- No hay backend, analítica ni cookies de terceros. La única persistencia es la bolsa de consulta en `localStorage`.
