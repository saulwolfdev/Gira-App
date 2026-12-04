# GIRA en Visual Studio Code

## Arranque diario

Abrí la carpeta `C:\dev\Gira-App` desde **Archivo → Abrir carpeta** o ejecutá estos comandos en PowerShell. Usá Node.js 22.12 o superior y npm. La combinación verificada es Node.js 24.18.0 y npm 11.16.0.

```powershell
Set-Location C:\dev\Gira-App
code .
npm install
npm run dev:all
```

Para reinstalar exactamente el lockfile, usá `npm ci`. El comando combinado prepara las copias del mock y resuelve Next y Storybook por separado. Reutiliza las instancias de GIRA que encuentre en los puertos solicitados e inicia los entornos faltantes. Si un puerto pertenece a otro servicio o un entorno falla, se informa el error y el otro entorno continúa. El observador de tokens se mantiene mientras el comando tenga algún servidor propio en ejecución. VS Code ofrece **Tasks: Run Task → Start All Environments** y tareas individuales en [tasks.json](.vscode/tasks.json).

| Entorno | URL o entrada |
| --- | --- |
| Home React | [127.0.0.1:3000](http://127.0.0.1:3000/) |
| Catálogo, combos y carrito | [Productos](http://127.0.0.1:3000/productos/) · [Combos](http://127.0.0.1:3000/combos/) · [Carrito](http://127.0.0.1:3000/carrito/) |
| Developer Hub | [127.0.0.1:3000/dev-hub/](http://127.0.0.1:3000/dev-hub/) |
| Design System | [127.0.0.1:3000/dev-hub/design-system/](http://127.0.0.1:3000/dev-hub/design-system/) |
| Design Lab e Image Lab | [Design Lab](http://127.0.0.1:3000/lab/) · [Image Lab](http://127.0.0.1:3000/lab/images/) |
| Simulación y administración | [Prototipos HTML](http://127.0.0.1:3000/design-lab/index.html) · [Admin mock](http://127.0.0.1:3000/design-lab/admin.html) |
| Brand Studio | [127.0.0.1:3000/brand-studio/index.html](http://127.0.0.1:3000/brand-studio/index.html) |
| Storybook | [127.0.0.1:6006](http://127.0.0.1:6006/) |
| Preview estática React | [127.0.0.1:4173/react/](http://127.0.0.1:4173/react/) |

| Comando | Uso |
| --- | --- |
| `npm run dev` | React con regeneración de tokens. |
| `npm run storybook` | Storybook independiente. |
| `npm run tokens:generate` | Regenerar CSS de tokens una vez. |
| `npm run tokens:watch` | Observar los JSON en una terminal independiente cuando React está detenido. |
| `npm run lint`, `npm run typecheck`, `npm test` | Revisar calidad, tipos y pruebas esenciales. |
| `npm run build`, `npm run build-storybook` | Compilar React y Storybook por separado. |
| `npm run build:preview`, luego `npm run preview` | Compilar y abrir la preview estática con las rutas históricas. |

Detené un comando con **Ctrl+C** en su terminal o con **Tasks: Terminate Task** en VS Code, y reinicialo ejecutándolo otra vez. `dev:all` solo cierra los servidores que inició. Una instancia reutilizada se detiene desde su terminal original. Si ambos entornos ya están activos, el comando confirma su reutilización y devuelve el control a la terminal. Si otro servicio ocupa un puerto, elegí otro. Los enlaces del Hub muestran los puertos predeterminados.

```powershell
npm run dev -- --port 3001
npm run storybook -- --port 6007
$env:GIRA_STORYBOOK_PORT = "6007"
npm run dev:all -- --port 3001
# Después de detener el comando combinado
Remove-Item Env:GIRA_STORYBOOK_PORT
npm run preview -- --port 4174
```

En Git Bash, usá la variable de entorno en la misma línea:

```bash
GIRA_STORYBOOK_PORT=6007 npm run dev:all -- --port 3001
```

## Modificar el producto

- **Home.** La ruta es [src/app/page.tsx](src/app/page.tsx), el layout está en [src/app/layout.tsx](src/app/layout.tsx) y la composición, navegación y datos en [src/features/home/](src/features/home/). Hero y tarjetas salen de [src/components/composite/](src/components/composite/), y las acciones, iconos e imágenes de [src/components/ui/](src/components/ui/). El [mapa detallado](docs/vscode.md#mapa-de-la-home) enumera las responsabilidades.
- **Tokens.** Partí de las [foundations](design-system/foundations/README.md) y editá [primitives.json](design-system/tokens/primitives.json), [semantic.json](design-system/tokens/semantic.json) o [components.json](design-system/tokens/components.json). Cambiá `palette.lime.$value` para seguir su recorrido hacia `--color-accent`, los CSS generados de `src/styles/` y `public/tokens.generated.css`, y las clases Tailwind `bg-primary` y `text-primary-foreground` definidas en [globals.css](src/styles/globals.css). `npm run dev` regenera al guardar. Los archivos `*.generated.css` se producen desde los JSON.
- **Componentes.** Buscá una pieza existente, editá sus props o agregá un componente en `src/components/ui/`, importalo desde una pantalla y documentá las variantes en `stories/*.stories.tsx`. Consultá el [ejercicio paso a paso](docs/vscode.md#construir-modificar-y-documentar-una-pieza).
- **Experimentos.** Agregá un `page.tsx` bajo [src/app/lab/](src/app/lab/) y reutilizá las piezas del producto. Next actualiza la vista local al guardar.
- **Fotografías.** Guardá el archivo aprobado bajo `public/assets/products/<marca>/`, actualizá el [registro](public/assets/product-images.json) y probá hero, tarjeta, combo, detalle y campaña desde el [Image Lab](http://127.0.0.1:3000/lab/images/). El SVG existente permanece como fallback. La [guía de imágenes](design-system/foundations/imagery.md) explica transparencia, etiquetas, recorte y ajustes CSS de contexto.

## Revisar, compartir y volver atrás

```powershell
npm run build:preview
npm run preview
```

Desde una segunda terminal podés ejecutar `npm run test:preview`. Para acceder desde un celular en la misma red, iniciá `npm run preview -- --host 0.0.0.0` y abrí `http://<IPv4-del-equipo>:4173/react/`. Obtené la IPv4 con `ipconfig` y comprobá el firewall local.

Para crear un borrador remoto, consultar las [instrucciones exactas de Netlify](docs/deployment.md#borrador-manual-en-netlify). Para revisar o recuperar una versión, ver [Producción y rollback](docs/deployment.md#producción-y-rollback).

## Evaluar las rutas V3

```powershell
npm run build:ecosystem
npm run test:ecosystem
npm run preview -- --ecosystem
```

Abrí [el Hub V3](http://127.0.0.1:4173/dev-hub/), [Workflow](http://127.0.0.1:4173/workflow/), [Brand Studio](http://127.0.0.1:4173/studio/) o [Storybook](http://127.0.0.1:4173/storybook/). Usá el [mapa de rutas de publicación](docs/deployment.md#salida-v3-del-ecosistema) para comprobar los destinos heredados. La versión previa con React en `/react/` sigue disponible con `npm run build:preview` y `npm run preview`.
