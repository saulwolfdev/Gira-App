# Desarrollo, preview y publicación

## Inventario de rutas

| Uso | Prototipo original | Next local | Netlify Deploy Preview |
| --- | --- | --- | --- |
| Home React | — | `/` | `/react/` |
| Catálogo, combos y carrito React | — | `/productos/`, `/combos/`, `/carrito/` | Mismas rutas con prefijo `/react` |
| Detalle y selector de packs | — | `/producto/brahma/` y otros productos del catálogo | Mismas rutas con prefijo `/react` |
| Developer Hub | — | `/dev-hub/` | `/react/dev-hub/` |
| Design System | — | `/dev-hub/design-system/` | `/react/dev-hub/design-system/` |
| Image Lab | — | `/lab/images/` | `/react/lab/images/` |
| Exploraciones React | — | `/lab/` | `/react/lab/` |
| Índice de los prototipos | — | `/design-lab/index.html` | `/react/design-lab/index.html` |
| App cliente mock | `/`, `/index.html` | `/design-lab/cliente.html` | `/`, `/index.html`, `/react/design-lab/cliente.html` |
| Admin mock | `/admin.html` | `/design-lab/admin.html` | `/admin.html`, `/react/design-lab/admin.html` |
| Brand Studio | — | `/brand-studio/index.html` | `/react/brand-studio/index.html` |
| Recursos históricos | `/app.js`, `/styles.css` | `/design-lab/app.js`, `/design-lab/styles.css` | Las rutas históricas y las de `/react/design-lab/` |

En desarrollo, Next redirige `/index.html`, `/admin.html`, `/app.js` y `/styles.css` a los recursos del Design Lab. En la preview, esas rutas se sirven directamente desde la raíz.

El cliente mock conserva catálogo, promociones, detalle, carrito, dirección, cobertura, verificación de edad, pago, comprobante, seguimiento, cuenta, historial y los escenarios del Laboratorio UX. El panel de operaciones conserva pedidos, detalle, inventario, rutas y ajustes. Son vistas internas y comparten estado entre pestañas únicamente cuando se sirven desde el mismo origen. Los enlaces desde React pueden abrir destinos acotados, por ejemplo `/design-lab/cliente.html?view=product&product=0` o `?view=home&lab=1`.

## Desarrollo y revisión local

Con Node.js `22.12+` y npm, instalar dependencias y ejecutar `npm run dev`. Abrir [la Home local](http://localhost:3000). Para revisar en un teléfono conectado a la misma red, comprobar que Next escucha en la interfaz de red y abrir `http://<IP-local-de-tu-equipo>:3000`. En Windows se puede consultar la IPv4 con `ipconfig`. La red y el firewall del equipo deben permitir el puerto. El almacenamiento de demo de un navegador es independiente del de otro dispositivo.

Ejecutar `npm run build` para exportar la aplicación a `out/` y `npm run build:preview` para preparar `preview/` con las rutas históricas. Ejecutar `npm run preview` para servir el paquete en http://127.0.0.1:4173/. Desde un celular, usar `npm run preview -- --host 0.0.0.0` y la IPv4 de la computadora en la misma red. En el puerto 4173, validar `/`, `/index.html`, `/admin.html`, `/react/` y cada destino de la tabla. Next incorpora `basePath` durante la compilación. Para cambiarlo, volver a compilar. [Next.js · basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)

## Deploy Preview en Netlify

Con autorización de publicación, subir una rama y abrir un PR hacia la rama de producción del sitio conectado. Revisar el resultado del chequeo Netlify y abrir la URL del Deploy Preview desde el PR. Si hace falta acceso desde el teléfono, abrir esa misma URL y completar el acceso a la preview si el sitio la protege. El PR proporciona una URL aislada y su preparación no requiere integrar la rama a producción. [Netlify · Deploy Previews](https://docs.netlify.com/deploy/deploy-types/deploy-previews/)

El paquete de preview ya es estático. En el primer deploy verificar en el log el comando `npm run build:preview`, el directorio `preview/` y cualquier plugin instalado en el sitio que pueda cambiar la publicación. [Netlify · Build plugins](https://docs.netlify.com/extend/install-and-use/build-plugins/)

## Borrador manual en Netlify

Desde la carpeta del repositorio, generá el paquete local y autenticá la CLI con tu cuenta de Netlify:

```powershell
npm run build:preview
npx netlify-cli login
npx netlify-cli deploy --no-build --dir preview --site ID_DEL_PROYECTO
```

Obtené `ID_DEL_PROYECTO` en **Project configuration → General → Project details → Project information** del proyecto GIRA. Confirmá el sitio indicado por la CLI. El comando crea un borrador. Reservá los modificadores `--prod` y `--prod-if-unlocked` para una publicación autorizada. [Netlify CLI · Draft deploys](https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/#draft-deploys)

Usá el campo **Website draft URL** que devuelve la CLI. En esa misma URL probá `/`, `/index.html`, `/admin.html`, `/react/`, `/react/dev-hub/`, `/react/dev-hub/design-system/`, `/react/lab/`, `/react/lab/images/` y `/react/brand-studio/index.html`. Abrí el mismo enlace desde el celular. Los enlaces a Storybook en el Hub apuntan a la instancia local del equipo de desarrollo.

## Producción y rollback

La integración existente se mantiene en GitHub y Netlify. Consultar por separado que Netlify reconoce la rama de producción configurada y que los archivos de la raíz funcionan en un deploy real. El bootstrap separa la activación de React en producción de su publicación como preview. Una activación futura requiere aprobación y pruebas en el deploy resultante.

Si hay que recuperar una publicación, confirmar con la persona responsable qué deploy de producción estable seleccionar. También se puede preparar una reversión versionada del commit afectado. El [baseline](auditoria-inicial.md#recuperación) permite comparar el árbol inicial y verificar el efecto. [Netlify · Manage deploys](https://docs.netlify.com/deploy/manage-deploys/)

## Storybook independiente

`npm run storybook` inicia el catálogo en [el puerto 6006](http://localhost:6006). `npm run build-storybook` exporta el catálogo a `storybook-static/`. Para compartirlo externamente con aprobación, publicar ese directorio por separado en un sitio o preview dedicado. El build de la aplicación y el build de Storybook se ejecutan por separado.

## Salida V3 del ecosistema

```powershell
npm run build:ecosystem
npm run test:ecosystem
npm run preview -- --ecosystem
```

La ruta de evaluación es http://127.0.0.1:4173/. El build sincroniza los tokens y ensambla los archivos en `ecosystem/`. Storybook se exporta a `storybook-static/` y se copia a `ecosystem/storybook/` cuando su build pasa. Ante un fallo de Storybook, la aplicación se puede revisar igualmente y su prueba de ruta informa la ausencia.

| Ruta V3 | Superficie |
| --- | --- |
| `/` | Home React. |
| `/admin/` | Panel simulado V7. Su ruta histórica `/admin.html` también existe. |
| `/mock/` | Índice HTML, cliente y administrador históricos. |
| `/lab/` | Exploraciones React e Image Lab. |
| `/studio/` | Editor de marca y plantillas. |
| `/design-system/` | Galería pública y contrato de marca. |
| `/storybook/` | Documentación estática de componentes. |
| `/workflow/` | Mapa navegable de escenarios comerciales. |
| `/dev-hub/` | Central de accesos y descarga de tokens. |

`/index.html` redirige al cliente HTML. `/react/*` conserva el acceso a la ruta equivalente en la raíz. Las reglas de Netlify salen del mismo mapa que usa la preview local. El contexto **Deploy Preview** usa `ecosystem/`. La configuración de producción conserva su salida anterior hasta validar y autorizar el cambio de raíz.

Para generar un [borrador manual de Netlify](#borrador-manual-en-netlify) con V3, seguí el mismo procedimiento con `npm run build:ecosystem` y `--dir ecosystem`. La separación permite validar rutas antes de solicitar publicación de producción.

El catálogo temporal de la versión pública está en [gira-app.netlify.app/storybook/](https://gira-app.netlify.app/storybook/). Se incorporó mediante un deploy manual de Netlify que conservó el manifiesto de los archivos ya publicados. El siguiente deploy automático del sitio estable puede reemplazarlo. El paquete V3 incluye el catálogo en esa ruta cuando su compilación termina correctamente.
