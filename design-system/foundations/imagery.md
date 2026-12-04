# Imagery y dirección de arte

La botella es protagonista en hero y campañas. En catálogo, packs y carrito debe convivir con el nombre, el precio y la acción. Brahma Chopp y Heineken consumen las fotografías proporcionadas por el propietario. Los productos sin foto aprobada conservan su ilustración SVG provisional.

## Registro y archivos

[product-images.json](../../public/assets/product-images.json) centraliza nombre, marca, ID de imagen, texto alternativo, variantes, packs y encuadre. El identificador gráfico de Brahma es `brahma-chopp`. La clave comercial `brahma` sigue siendo válida para los enlaces y los consumidores existentes.

| Recurso | Original | Dimensiones y proporción |
| --- | --- | --- |
| Brahma Chopp | `public/assets/products/brahma-chopp.png` | 768 × 1024, 3:4 |
| Heineken | `public/assets/products/heineken.png` | 768 × 1024, 3:4 |

Ambos PNG tienen canal alfa. La inspección técnica da muestras con alfa 0 y 254. Una parte de los negros, el halo inferior y el esfumado pertenecen al arte original. Los WebP optimizados se registran con `photo.optimizedSrc` y conservan la transparencia. El PNG original se mantiene disponible desde `photo.src`.

Para incorporar un producto, usá una ruta relativa a `public/` y las dimensiones efectivas del recurso. Conservá el original y registrá su versión de entrega si existe. Ajustá el encuadre con la presentación del registro y las capas de composición.

## Proporciones y encuadre

- **Hero y promoción.** Reservar espacio negativo para texto y acción. Permitir desborde controlado dentro del bloque, con un límite exterior que proteja el viewport y las etiquetas.
- **Card y detalle.** Mantener visibles tapa y base con un ajuste que conserve proporciones. Ajustar el anclaje cuando el producto esté desplazado dentro de su PNG. Evitar aplicar el mismo centrado de píxel a todas las botellas.
- **Packs.** Una o dos botellas sirven como representación simbólica. La cantidad se comunica en texto. En el selector, sostener la jerarquía de datos y acción en los estados visual, compacto, destacado, seleccionado y no disponible.
- **Thumbnail y carrito.** Priorizar silueta y legibilidad. Reducir los efectos ambientales cuando el espacio es pequeño. Conservar la proporción al cambiar el tamaño de presentación.

## Iluminación y capas

- **Correcto.** Usar el arte entregado tal como está y conservar condensación, reflejos, contraste, etiquetas y halo. Revisar el esfumado sobre carbón, sobre claro y en cuadrícula alfa.
- **Correcto.** Agregar un gradiente o halo independiente de la foto si la composición lo pide. Un halo extra debe acompañar al original sin sobreexponer la base. Mantener suaves las sombras.
- **Incorrecto.** Estirar con `object-fit: fill`, aplicar un fondo rectángulo al recorte, dibujar un borde duro, alterar etiquetas o recortar cuello y base al usar una tarjeta compacta.

Aplicar posición, escala, proporción, halo y recorte mediante `ProductImage` o el contenedor del layout. La ilustración provisional corresponde a los productos sin foto. Las imágenes aprobadas mantienen el PNG original como recurso disponible.

## Prueba visual

En `/lab/images/` compará un solo registro en recurso aislado, hero, card, combo, detalle y campaña. Probá las posiciones horizontal y vertical, la escala, proporciones 3:4, 1:1 y 4:3, tres fondos y los interruptores para gradiente, sombra y recorte. El control de halo agrega una capa al esfumado de origen. El comparador `/dev-hub/design-system/#image-system` muestra ambas fotografías usando el mismo componente React.

Comprobar en mobile y desktop. Confirmar que el desborde queda dentro de la escena, que la etiqueta se lee y que los controles conservan foco visible. En Storybook documentar los estados usando componentes reales. Brand Studio consulta el mismo registro y mantiene fondo, producto y efectos como capas de la composición.

## Biblioteca compartida

| Recurso | Origen |
| --- | --- |
| Firma tipográfica | Roles `identity` y `type` de los JSON canónicos. |
| Fotos de producto | [Registro](../../public/assets/product-images.json) y archivos bajo `public/assets/products/`. |
| Packs | Composición simbólica de los recursos de producto. |
| Fondos, texturas y condensación adicional | Recursos de arte pendientes o imágenes locales del proyecto de Brand Studio. |
| Iluminación y sombras | Tokens y CSS de la aplicación. Capas independientes en los proyectos editables de Brand Studio. |
