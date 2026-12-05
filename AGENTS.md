# GIRA / Wolf Night — instrucciones del proyecto

- La Home React convive con el prototipo funcional. `index.html`, `admin.html`, `styles.css` y `app.js` siguen siendo las fuentes del cliente y la administración simulados. Conservar las rutas originales.
- Mobile-first, oscuro, negro/carbón, lima como acento, tipografía limpia y botella protagonista. Conciliar cambios con la Home V7 y las foundations. Editar los JSON de tokens y regenerar CSS.
- Reusar componentes React de `src/components` en la aplicación, el Design Lab y Storybook. Mantener Brand Studio independiente. Evitar servicios y dependencias sin necesidad concreta.
- Marcas GIRA / SEGUÍLA / PINTÓ. Combos de 3, 6 o 12 de la misma cerveza. Cobrar envases retornables faltantes.
- Validar cobertura antes de cobrar. Transferencia preferida o efectivo configurable. Sin QR ni tarjetas. Verificar transferencias en administración antes de despachar. El efectivo se cobra contra entrega tras confirmación operativa.
- WhatsApp opcional para asistencia. Mantener los estados de pedido en la app. Preservar laboratorio UX, navegación, carrito y administración simulada.
- Usar datos mock sin credenciales. Firebase es opcional y los flujos existentes no lo usan. No desplegar a producción sin aprobación.
- Verificar sintaxis, rutas, comportamiento y responsive según el cambio. Ver `docs/arquitectura.md`, `docs/vscode.md` y `docs/deployment.md`.
- Tratar los SVG de producto como placeholders. Incorporar fotografías aprobadas mediante el registro de assets y validar las composiciones en Image Lab.

## Dirección visual V6

- Usar [identidad principal](docs/design/references/gira-primary-visual-reference.png) y [composición y profundidad](docs/design/references/gira-composition-reference.jpg) como referencias obligatorias. La segunda aporta superposición, volumen y ruptura de marco. El acento comercial sigue siendo lima.
- El catálogo activo contiene Brahma Chopp y Heineken de 1 litro, con packs x3, x6 y x12. Conservar IDs, precios, pedidos previos y reglas de V7.
- Los recursos originales se preservan. En las composiciones nuevas, usar las fotografías aisladas del registro y resolver iluminación y sombra ambiental como capas independientes. Ver [dirección](docs/design/visual-direction.md) y [sistema de imágenes](docs/design/image-system.md).
