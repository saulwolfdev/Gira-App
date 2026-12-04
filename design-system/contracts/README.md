# Contratos de componentes

| Componente | Anatomía y variantes | Interacción |
| --- | --- | --- |
| `StoreShell` | Encabezado, navegación inferior y área principal. Recibe destino activo y ruta base. | La navegación corresponde a enlaces con estado actual y nombres accesibles. La barra inferior respeta la safe area. |
| `LocationSelector` | Acción de ubicación y diálogo de edición de zona del simulador. | Etiqueta visible, cierre desde el diálogo y confirmación explícita. La cobertura se valida en el checkout. |
| `ProductCard` | Nombre, pack, precio, arte opcional y destino. Variantes `store` y `lab`. | Una sola acción de navegación por tarjeta. El arte de apoyo se anuncia según el contexto. Si falta stock, mostrar el estado textual. |
| `ProductImage` | Arte preparado por contexto. Acepta escala y posición cuando la composición lo requiere. | El placeholder conserva espacio y representa el estado provisional. La fotografía comparte registro con el laboratorio de imágenes. |
| `ActionLink` | Enlace con énfasis primario o secundario. | Los destinos usan enlaces. Las mutaciones usan botones con nombre visible o accesible. |
| `Bottle` | SVG provisional con un identificador por instancia. | Mantiene sus gradientes al renderizar varias botellas juntas. |

Los selectores de pack y cantidad mantienen el nombre del control y el estado seleccionado o deshabilitado en el marcado. Los controles principales toman 44 px como referencia táctil y el foco es visible con teclado. Al reducir el ancho, priorizar el ancho suficiente para nombres, precio y controles. Asociar mensajes de error con su acción y comunicar disponibilidad mediante texto.

Los tipos de props y las stories son el contrato ejecutable. Revisar primero los componentes existentes antes de introducir variantes. [Foundations](../foundations/README.md)
