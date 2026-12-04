# Validación del bootstrap

## Compilación y fuentes

| Chequeo | Resultado |
| --- | --- |
| `npm run tokens:generate` | PASS. CSS reproducible para React, Storybook y páginas estáticas. |
| `npm run lint` | PASS. ESLint sin errores ni advertencias del proyecto. |
| `npm run typecheck` | PASS. Generación de tipos de Next y TypeScript estricto. |
| `npm run test` | PASS. Cuatro pruebas de tokens, referencias inválidas, destinos del mock y persistencia del carrito. |
| `npm run build` | PASS. Export estático de Home y laboratorio. |
| `npm run build:preview` | PASS. Mock y admin en la raíz, aplicación en `/react/`. |
| `npm run build-storybook` | PASS. Export independiente con avisos de Vite sobre chunks y directivas de Next. |
| Git y JS del mock | PASS. `git diff --check`, sintaxis JS y los cuatro archivos originales iguales al baseline `5d37b1c`. |

Los scripts de Next usan Webpack porque la ejecución de Turbopack con procesos externos de PostCSS encontró un bloqueo de loopback en el entorno de validación. El script de Storybook usa su propia configuración Vite.

## Home, responsive y navegación

`npm run test:preview` sirvió el paquete estático local y ejecutó Chrome con Playwright.

- **Geometría.** Encabezado, hero, titular, botella, CTA, grilla y navegación coincidieron a 320, 390 y 1280 px. Ambas Home carecieron de scroll horizontal en esos anchos.
- **Capturas.** Se generaron pares HTML/React en `test-results/home/` a 390 y 1280 px. La comparación por píxeles detectó diferencias limitadas a los rótulos inferiores, con un 0,209 % de píxeles distintos en móvil y un 0,064 % en escritorio.
- **Teclado y semántica.** El primer control recibió foco con indicador visible. Los destinos públicos se expusieron como enlaces con nombre accesible. Queda pendiente una evaluación completa con tecnologías de asistencia.
- **Interacciones.** El CTA abrió catálogo, la tarjeta Brahma abrió el detalle y el flujo de envases agregó el pack al carrito. La navegación desde React recuperó ese carrito. El acceso al Laboratorio UX abrió sus escenarios.
- **Rutas y consola.** Respondieron Home HTML, Home React, administración HTML, índice y laboratorio React, y Brand Studio. Chrome no registró errores de consola, JS ni respuestas HTTP fallidas durante la prueba final.
- **Marca.** Brand Studio cambió entre Gira, Seguíla y Pintó y Chrome inició la descarga del SVG correspondiente para cada opción.
- **Modo desarrollo.** `npm run dev` respondió en el puerto 3000. El acceso histórico `/admin.html` resolvió la entrada mock con HTTP 200.

## Storybook en navegador

Chrome renderizó la Home de demostración, la tarjeta sin stock y la variante secundaria de la acción desde http://127.0.0.1:6006/.

## Revisión de interfaz

| Dimensión | Evaluación del alcance probado |
| --- | --- |
| Coherencia del producto y claridad del flujo | 9/10. Los controles visibles llevan a las vistas previstas. |
| Jerarquía, tipografía, espaciado, densidad y consistencia | 9/10. Geometría equivalente y diferencias visuales limitadas a los rótulos inferiores. |
| Feedback de interacción | 8/10. Se probó la navegación y la confirmación del carrito simulado. |
| Responsive | 9/10. Se midieron tres anchos y se compararon dos capturas. |
| Accesibilidad | 8/10. Teclado, foco y nombres cubiertos en el recorrido; evaluación con tecnologías de asistencia pendiente. |
| Mantenibilidad | 8/10. Tokens y componentes compartidos; la adaptación de CSS al mock tiene un contrato verificado por el generador. |

## Alcance de publicación de la Iteración 01

**GO para revisión local de la preview.** El paquete estático está en `preview/`. La cobertura incluye la Home, su navegación al mock y las rutas enumeradas. Los datos siguen siendo demostrativos y Firebase queda preparado para una integración posterior.

**Netlify remoto · PENDIENTE.** No se publicó una URL de preview ni se activó producción. El acceso al panel del sitio no se verificó. El procedimiento y el rollback están en [Deployment](deployment.md).

## Iteración 02

- PASS: `npm run dev:all` levantó React en 3000 y Storybook en 6006. Un puerto inválido produjo un fallo controlado de Storybook. React respondió HTTP 200 y el observador regeneró el CSS tras tocar un JSON.
- PASS: la preview local arrancó con `npm run preview` en 4173. Los builds de aplicación, preview y Storybook pasaron, al igual que ESLint, TypeScript y las pruebas esenciales.
- PASS: Developer Hub mostró rutas y documentación del repositorio. Chrome verificó la copia de comandos y el respaldo de selección de texto. El Hub y el Design System funcionaron a 320 y 1280 px.
- PASS: Image Lab mostró los seis contextos registrados y la story ProductImage se cargó desde Storybook. La Home preservó la geometría con los SVG provisionales. La activación de fotografías se comprobará al recibir archivos aprobados.
- PASS: `index.html`, `admin.html`, `app.js` y `styles.css` coinciden con el baseline Git.

Las capturas de esta iteración se guardaron en `test-results/iteracion-02/`.

**Netlify · PASS.** El [borrador de Iteración 02](https://6b107a319dcb2d27bace1bc0--gira-app.netlify.app/react/dev-hub/) respondió en las once rutas probadas y sirvió el registro de imágenes. Chrome en modo móvil verificó que el contenido renderizara sin errores de consola ni desborde horizontal. El deploy activo de producción conservó el ID `6b0e35b710dcdd7aef4176cb` antes y después de crear el borrador.

## Product UI de alta fidelidad

La Home React toma la composición de la referencia oscura. Usa carbón, superficies en capas, lima y jerarquía editorial. Conserva tipografía de sistema y añade inclinación en el titular. Las nueve capturas viven en `design-system/references/visual/`; sus usos están documentados en `design-system/references/art-direction.md`.

| Recorrido | Estado |
| --- | --- |
| Home, catálogo, combos, detalle, packs y carrito | React. Los precios, el stock inicial y la retornabilidad coinciden con V7. |
| Dirección, cobertura, revisión, transferencia, comprobante, confirmación y seguimiento | Simulador HTML. El carrito y la zona elegida se comparten en la misma pestaña y origen. El comprobante de prueba queda pendiente de validación. |
| Administración, cuenta y escenarios UX | Simulador HTML. |
| Firebase | Configuración disponible para una integración futura. |
| Fotografías | SVG provisionales registrados para seis productos. Pendientes WebP o PNG aprobados con fondo transparente. |

- PASS en Chrome: Home, catálogo, combos, detalle y carrito a 320, 360, 390, 430, 768 y 1280 px, sin desborde horizontal ni errores de consola en el recorrido verificado.
- PASS en Chrome: foco visible, diálogo de zona con Escape y retorno de foco, Brahma x6 a $34.000, persistencia de zona y carrito, validación de cobertura, comprobante ficticio y seguimiento con pago pendiente.
- PASS en Storybook: Home sin arte, foundations visuales, selección por teclado y movimiento reducido en las muestras verificadas.
- PASS en generación de tokens, ESLint, TypeScript, siete pruebas, builds de preview y Storybook. Los HTML, JS y CSS históricos conservan su contenido. La preview sirve también `/studio/` y `/design-system/`.
- Capturas en `test-results/high-fidelity/`: Home anterior, Home nueva y Home sin arte. La preview se ejecutó localmente.
- PASS adicional: filtros de ofertas, vacío de búsqueda y compra deshabilitada para Miller sin stock. Axe no reportó infracciones en el análisis automatizado de las cinco vistas comerciales a 390 px. Se comprobó el selector de packs y el estado sin stock con los componentes reales en Storybook.
- PASS en `npm run build`, `npm run dev:all` (arranque y reutilización) y `npm run preview`. La salida de Storybook incluye advertencias no bloqueantes de Vite sobre bundles y directivas de Next.

## Image System V1

Brahma Chopp y Heineken usan el registro común en React, Storybook, Image Lab, Design System, Brand Studio y las copias publicadas del laboratorio V7. Cada PNG original mide 768 × 1024 y conserva el SHA-256 del archivo entregado. Cada WebP es sin pérdida y conserva exactamente el alfa. El ahorro es 27,5 % (Brahma) y 29,1 % (Heineken). El esfumado adicional de los bordes se aplica en CSS sin reescribir los archivos.

El comprobante de Canva se documenta en `design-system/templates/README.md`. Se verificó la estructura del PPTX descargado con texto nativo y capas gráficas separadas. El documento de referencia permanece intacto. Canva admite importar el PPTX manualmente como diseño nuevo y resta validar la fidelidad del importador con un diseño real.
