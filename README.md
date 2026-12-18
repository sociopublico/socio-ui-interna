# UI interna

Librería de primitivas para las herramientas del equipo. Los valores viven solo en `tokens.css`. Las reglas están en `marca.md` y `ui-interna.md`. Esos tres archivos no se reescriben desde el código del kit.

## Qué exporta

- Hojas: `tokens.css`, `src/styles.css` (importa los tokens y define las clases de tipo y de primitiva).
- Tipo: `.tipo-titulo`, `.tipo-subtitulo`, `.tipo-bajada`, `.tipo-ui`, `.tipo-ui-fuerte`, `.tipo-parrafo`, `.tipo-dato`, `.tipo-etiqueta`.
- React: `Button`, `TextLink`, `Field`, `Notice`, `Empty`, `Chip`, `Tabs`, `PageHeader`, `Pager`.
- `Tabs` y `Pager` llevan `"use client"`. El resto no.

Los links no usan Next ni un `basePath`. `TextLink` y `Button` reciben `href` (ancla nativa) o `link` (nodo que arma la app). `PageHeader.action` es un nodo.

El copy de paginación, pestañas y avisos lo pasa cada app.

## Instalar más adelante

Todavía no está cableado en SMS ni en el CRM. Cuando corresponda, cada app declara la dependencia y transpila el paquete si hace falta:

```bash
npm install ../socio-ui-interna
```

```ts
import "@sociopublico/ui-interna/styles.css";
import { Button, Field, controlClassName } from "@sociopublico/ui-interna";
```

Cargar Geist, STIX Two Text y Geist Mono en el layout de la app. React 19 es peer dependency.

En Next, si el paquete se consume desde el código fuente TypeScript antes de publicar `dist/`, agregar `transpilePackages: ["@sociopublico/ui-interna"]`.

## Muestras

Desde la raíz de este repo:

```bash
npm install
npm run samples
```

Abrir [http://localhost:4173/samples/](http://localhost:4173/samples/). La página monta los componentes React del kit.

El sitio publicado queda en [https://sociopublico.github.io/socio-ui-interna/](https://sociopublico.github.io/socio-ui-interna/). En el repo: Settings → Pages → Source: GitHub Actions. Cada push a `main` corre el workflow y vuelve a publicar las muestras.

Para armar el mismo build en local:

```bash
npm run samples:build
npm run samples:preview
```

Abrir [http://localhost:4173/socio-ui-interna/](http://localhost:4173/socio-ui-interna/).
