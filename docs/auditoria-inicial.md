# Auditoría inicial de WOLF NIGHT / GIRA

## Punto de partida

La auditoría toma como baseline `5d37b1cab826204128fb91157cdc15e223a25e83`, con `main` y `origin/main` visibles localmente y sin cambios en el árbol de trabajo al iniciar. El remoto configurado es [saulwolfdev/Gira-App](https://github.com/saulwolfdev/Gira-App). El brief identifica [gira-app.netlify.app](https://gira-app.netlify.app) como sitio público. La consulta desde este entorno no permitió comprobar su contenido ni la configuración de la cuenta Netlify. La configuración versionada publicaba el directorio raíz sin paso de compilación. No había workflows de GitHub en los archivos seguidos.

| Capa | Evidencia en el baseline | Decisión para el bootstrap |
| --- | --- | --- |
| Cliente mock | `index.html` monta `#app`; `app.js` renderiza Home, catálogo, promociones, detalle, carrito, cobertura, pago, seguimiento y cuenta. | Usar la Home como referencia y conservar el simulador para los flujos posteriores. |
| Administración mock | `admin.html` activa `data-mode="admin"`; `app.js` limita vistas y comandos según el modo. | Conservar la entrada independiente. La separación de interfaces es propia del demo; la autorización de un servicio real requerirá controles de servidor. |
| Estado | `app.js` mantiene un estado por pestaña en `sessionStorage` y campos mock compartidos en `localStorage`. Los eventos de almacenamiento actualizan las otras pestañas del mismo origen. | Mantener los dos HTML en el mismo origen. La Home React delega las operaciones de pedido al mock. |
| Laboratorio UX | El cliente incluye un panel con escenarios alternativos, selector de marca y de posición del carrito, saltos a vistas y un pedido de ejemplo. | Indexar los HTML y ofrecer un espacio React aparte para iterar. |
| Identidad y recursos | `styles.css` contiene fondo carbón, lima `#caff00`, tipografía de sistema y contenedor de `480px`. `app.js` contiene logo en CSS, iconos y botellas SVG en línea; el árbol inicial carece de archivos fotográficos y fuentes descargables. | Conservar las ilustraciones, el contraste, las proporciones y el encuadre. |
| Sistema y Brand Studio | El CSS define patrones de botones, tarjetas, etiquetas, navegación, paneles y estados. El árbol Git inicial carece de un Design System o Brand Studio separado. | Extraer los valores reales y crear una entrada Brand Studio a partir de la identidad disponible. |
| Dependencias | El prototipo usa APIs del navegador, sin `package.json`, framework ni SDK en el baseline. | Añadir el entorno React como capa separada. Mantener el demo como HTML/CSS/JS. |

## Inconsistencias y prioridades

- **Alta · Límites del demo.** Cobertura, pagos, stock y operaciones viven en el navegador. Un comprobante y una orden simulados carecen de efectos externos. Mantener esa condición visible y comprobar la separación cliente/admin; cualquier integración real necesita autorización y reglas verificadas.
- **Media · Varias expresiones del mismo rol visual.** El lima se repite en foco, acción, logo y estados. Algunas reglas posteriores cambian el fondo y el ancho de navegación. Usar los valores efectivos de la cascada para la Home, con alias semánticos donde el rol pueda variar por separado.
- **Media · Superficie monolítica.** `app.js` reúne datos, arte SVG, navegación, reglas transaccionales y cadenas HTML, con estilos en línea en varias vistas. Extraer componentes React para Home y preservar la lógica existente para evitar duplicar reglas de negocio. Comprobar cada destino y los estados mock que activa.
- **Baja · Documentación desfasada.** El README inicial identifica V6, mientras `index.html` indica V7. Distinguir el simulador existente del bootstrap React en la documentación y conservar el historial de Git como evidencia de la secuencia.

## StudioWolf MAX V4

La guía instalada y la aportada para esta sesión identifican la revisión `4.0.1` y documenta los modos QUICK, SMART y MAX, la selección puntual de skills y la revisión por especialistas. El perfil permite distinguir inspección, refinamiento visual, implementación y verificación. El proyecto conserva sus reglas relativas a cobertura, envases, transferencias, efectivo y administración independiente. La configuración global queda fuera del alcance de este bootstrap.

## Recuperación

El commit indicado al inicio permite inspeccionar el estado anterior con `git show` o abrir una copia de comparación sin modificar el árbol actual. Ejecutar desde la terminal del proyecto si se necesita esa copia:

```powershell
git worktree add --detach ../Gira-App-baseline 5d37b1c
```

Para revertir un cambio integrado, identificar el commit que lo contiene y preparar una reversión en una rama para revisión. Los comandos de publicación y el rollback de producción requieren aprobación. Véase [deployment](deployment.md).
