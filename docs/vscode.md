# Guía práctica de GIRA en Visual Studio Code

## Abrir y ejecutar

1. En Visual Studio Code, elegí **Archivo → Abrir carpeta** y seleccioná la raíz de `Gira-App`, la carpeta que contiene `package.json`. Si el comando `code` está disponible, podés ejecutar `code .` desde esa carpeta.
2. Abrí la terminal integrada. Comprobá `node --version` y `npm --version`. El proyecto declara Node.js `22.12+`; Netlify usa Node.js 24. Instalá las versiones fijadas en `package-lock.json` con `npm ci`.
3. Ejecutá `npm run dev` y abrí [la Home React](http://localhost:3000). El proceso prepara los tokens y las copias del mock; al editar los JSON, el generador vuelve a ejecutarse.
4. Desde otra terminal ejecutá `npm run storybook` y abrí [Storybook](http://localhost:6006). Podés iniciar este proceso con la aplicación detenida.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Ejecuta Next.js en modo desarrollo y observa cambios de tokens. |
| `npm run tokens:generate` | Genera el CSS del sistema a partir de los JSON. |
| `npm run tokens:watch` | Observa el directorio de tokens y regenera el CSS. |
| `npm run storybook` | Inicia el catálogo visual en el puerto 6006. |
| `npm run build-storybook` | Exporta el catálogo a `storybook-static/`. |
| `npm run format` | Formatea el código del bootstrap con Prettier. |
| `npm run lint` | Revisa el código con ESLint. |
| `npm run typecheck` | Genera tipos de las rutas y verifica TypeScript. |
| `npm run test` | Ejecuta las pruebas esenciales declaradas en `tests/`. |
| `npm run build` | Exporta el sitio Next.js a `out/`. |
| `npm run build:preview` | Prepara el paquete `preview/` con la app bajo `/react/` y el mock en la raíz. |
| `npm run test:preview` | Prueba la preview en Chrome y genera capturas comparativas en `test-results/home/`. Ejecutar después del build de preview. |

## Mapa de la Home

| Archivo o carpeta | Responsabilidad |
| --- | --- |
| `src/app/page.tsx` | Entrada de la Home en el App Router. |
| `src/app/layout.tsx` | Idioma, metadatos y estilos compartidos. |
| `src/features/home/home.tsx` | Composición de Home, copy y destinos de compra. |
| `src/features/home/store-shell.tsx` | Encabezado, navegación inferior y accesos al demo. |
| `src/features/home/products.ts` | Datos mock de los packs destacados. |
| `src/components/ui/action-link.tsx`, `icon.tsx`, `product-image.tsx`, `bottle.tsx` | Acción de navegación, iconos y arte reutilizable de botella. |
| `src/components/composite/home-hero.tsx`, `product-card.tsx` | Composiciones del hero y de las tarjetas de pack. |
| `src/styles/globals.css` | Estilos de producto y puente de variables hacia Tailwind CSS. |
| `src/styles/tokens.generated.css` | Variables generadas para React y Storybook. |
| `src/styles/prototype.generated.css` | Reglas de la referencia HTML con sustituciones de tokens. |
| `index.html`, `app.js` y `styles.css` | Referencia de la Home aprobada y código del mock que atiende las acciones de compra. |

## Editar tokens y ver su efecto

Las decisiones de los fundamentos se traducen primero en valores primitivos en `design-system/tokens/primitives.json`. `semantic.json` les asigna un rol, como fondo, texto o acento. `components.json` puede referenciar un rol desde un ajuste propio de una pieza. Editá los JSON y ejecutá `npm run tokens:generate` si el observador está detenido. Los archivos con sufijo `.generated.css` son salidas del generador y se sobreescriben. Los índices HTML reciben su copia del CSS desde `public/tokens.generated.css`.

| Ejercicio | Cambio y efecto esperado |
| --- | --- |
| Color | En `primitives.json`, cambiá `palette.lime.$value` de `#caff00` a `#d4ff28` y observá controles, logo y Brand Studio. `color.accent` referencia ese valor. |
| Padding | En `components.json`, cambiá `space.hero-inline.$value` de `{size.px16}` a `{size.px20}`. `--space-hero-inline` aumenta el padding horizontal del hero React de 16 a 20 píxeles. |
| Tipografía | En `primitives.json`, cambiá temporalmente `type.bodyFamily.$value` de `["system-ui", "sans-serif"]` a `["Georgia", "serif"]`. `--font-body` actualiza la Home y la vista de marca. Restaurá los valores originales al terminar el ejercicio. |
| Componente | En `src/features/home/home.tsx`, cambiá `Explorar combos` por `Ver combos`. El texto cambia en la Home; la apariencia y semántica se definen en `src/components/ui/action-link.tsx`. Si cambiás la pieza compartida, revisá también `stories/action-link.stories.tsx`. |

En `globals.css`, el bloque `@theme inline` conecta `--color-accent` a `--color-primary`. Una pieza puede usar la clase `bg-primary text-primary-foreground` para consumir esa pareja. Esa convención permite integrar componentes compatibles con shadcn/ui cuando el producto necesite alguno.

## Construir, modificar y documentar una pieza

1. Buscá en `src/components/`, en Storybook y en [los contratos](arquitectura.md#contratos-y-patrones-de-implementación) si hay una pieza que resuelva el caso. Antes de cambiar una pieza existente, usá **Buscar todas las referencias** con `Shift+F12` para ubicar sus pantallas e historias.
2. Para una pieza simple, creá `src/components/ui/pack-label.tsx`. Declarale props con TypeScript, elegí el elemento semántico y consumí los roles visuales disponibles. Para esta práctica, una etiqueta de pack puede aceptar únicamente `units: 3 | 6 | 12`:

   ```tsx
   export function PackLabel({ units }: { units: 3 | 6 | 12 }) {
     return <span>Pack x{units}</span>;
   }
   ```

3. Importala desde `src/app/page.tsx` con `import { PackLabel } from "../components/ui/pack-label"` y renderizá `<PackLabel units={3} />` en el JSX de un ejercicio. Si necesitás más de una apariencia, agregá una prop explícita como `variant: "default" | "subtle"` con valor por defecto y revisá ambas variantes. La tarjeta existente ya muestra su cantidad.
4. En `stories/`, creá una historia `*.stories.tsx` que importe exactamente ese componente. Definí el `component` en el `meta`, una historia principal con `args` y las variantes o estados que cambien su comportamiento. Usá los controles de Storybook y probá teclado y foco cuando corresponda. [Storybook · Writing stories](https://storybook.js.org/docs/writing-stories)
5. Los cambios de contenido de la Home viven en la feature. Para crear una pantalla, agregá `src/app/tu-pantalla/page.tsx` con un `export default` y abrí `/tu-pantalla/`. Para experimentar, usá la [entrada React de laboratorio](http://localhost:3000/lab/) o el [índice HTML](http://localhost:3000/design-lab/index.html).

## Preparar Firebase, Git y una preview

- **Firebase.** Con el proyecto Firebase autorizado, copiá `.env.example` a `.env.local` y completá los valores web de la app registrada. Reiniciá `npm run dev`. `src/lib/firebase/client.ts` inicializa el SDK a demanda con los campos mínimos y devuelve `null` en el servidor o si falta configuración. La Home y los simuladores usan datos mock. Nunca copies una clave de servicio ni uses variables `NEXT_PUBLIC_` para secretos. Antes de conectar pedidos, definí autenticación y reglas del backend y comprobá permisos por rol. [Firebase · Configuración web](https://firebase.google.com/docs/web/setup)
- **Git.** Consultá `git status --short` y `git diff` antes y después de editar. Para practicar en una rama propia, usá `git switch -c codex/mi-iteracion`. Cuando el cambio esté revisado, la autorización vigente determina si corresponde crear el commit, subirlo o abrir el PR. El [baseline](auditoria-inicial.md#recuperación) se puede abrir en otra carpeta para comparar.
- **Preview y deployment.** Ejecutá lint, typecheck, pruebas y build, y después `npm run build:preview`. Revisá la [guía de deployment](deployment.md) para servir el resultado en local o preparar un Deploy Preview de GitHub/Netlify con autorización. El build de Storybook se puede revisar y compartir de forma independiente.

## Construir una pantalla comercial

`src/features/home/store-shell.tsx` compone el encabezado y la navegación compartidos. Las rutas `src/app/productos/`, `src/app/combos/`, `src/app/producto/` y `src/app/carrito/` usan ese shell con los componentes de `src/features/commerce/`. Para agregar una pantalla del mismo estilo, importá `StoreShell`, pasale el `basePath` y seleccioná el destino activo. Conservar un solo `h1` y un nombre accesible en cada acción.

La Home usa una variante `store` de `ProductCard` y un `ProductImage` de campaña. Las stories `Demo` y `SinArte` muestran la misma Home con y sin imágenes. Para una variante nueva, agregá la prop al componente real, aplicá clases o atributos en ese archivo y declarala en su story.

Los roles comerciales nacen en `design-system/tokens/semantic.json`. Por ejemplo, `color.commerce-canvas` se convierte en `--color-commerce-canvas`. `src/styles/store.css` usa la variable en el fondo de tienda, y la story de Foundations lee esa misma variable. `globals.css` conserva el puente Tailwind para `bg-primary`, `text-primary-foreground` y los estilos existentes. Ejecutá `npm run tokens:generate` si el observador está detenido.
