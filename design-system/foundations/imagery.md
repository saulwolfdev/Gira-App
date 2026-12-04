# Imagery y dirección de arte

La botella es protagonista en la Home y complementa nombre, precio y acción. Las ilustraciones SVG de Heineken y Brahma son placeholders provisionales. El prototipo HTML conserva además su propio arte inline. La fotografía definitiva debe provenir de un producto real, tratarse externamente y estar aprobada por el propietario.

## Recepción y preparación

- Recortar todo el fondo y verificar el canal alfa en fondos claro y carbón. Revisar bordes, halos, restos de fondo y detalle de tapa y cuello.
- Conservar silueta, proporciones, etiquetas y colores originales. Corregir iluminación, contraste y balance de color en conjunto para mantener consistencia entre marcas.
- Aplicar condensación solo cuando corresponda y cuando la etiqueta mantenga legibilidad. Evitar fondos, sombras ambientales o resplandores adheridos al archivo maestro.
- Guardar archivos con transparencia en PNG o WebP. Usar AVIF con alfa cuando se haya verificado en los navegadores objetivo. Optimizar peso para web y guardar el maestro por separado.

## Incorporar una foto aprobada

Colocar el archivo en `public/assets/products/<marca>/`. Abrir `public/assets/product-images.json` y sustituir `photo: null` en la marca correspondiente por un objeto como este ejemplo:

```json
{
  "src": "assets/products/heineken/botella-1l.webp",
  "width": 600,
  "height": 1280,
  "alt": "Botella Heineken de 1 litro con etiqueta verde"
}
```

Usar las dimensiones reales del archivo y una ruta relativa a `public/`, sin barra inicial. Los ejemplos no corresponden a archivos existentes. Para sumar otras marcas, crear primero su registro y luego enlazarlo en los datos del producto. Mantener las ilustraciones existentes como fallback durante la carga o si el archivo falla. Brand Studio lee el mismo catálogo y muestra las fotos registradas.

## Componer y verificar

`ProductImage` usa `contain` como ajuste predeterminado y admite posición, aspecto, escala, alineación y desborde para fotografías. Mantener la silueta completa en tarjetas y detalle. En un hero o campaña, controlar el recorte desde el contenedor y usar CSS para gradientes, fondos y sombras. La composición puede sobresalir de su marco interior si el contenedor exterior limita el ancho del documento. Usar texto alternativo cuando el recurso aporte información y `alt=""` cuando el texto vecino ya la comunique.

En `/lab/images/`, comparar el mismo producto aislado, en hero, tarjeta, combo, detalle y campaña. Revisar posición, escala, transparencia, recorte y overflow a 320 px y a anchos mayores. Confirmar que la apariencia funciona en la Home, las stories y Brand Studio antes de dar por aprobado el cambio.

## Biblioteca de recursos V3

| Recurso | Origen y consumo |
| --- | --- |
| Nombre y firma tipográfica | Roles `identity` y `type` de los JSON canónicos. React y el editor los proyectan en su composición. |
| Producto | `public/assets/product-images.json` referencia archivos aprobados bajo `public/assets/products/`. Los consumidores comparten la clave de producto. |
| Packs | Composición simbólica de los recursos de producto. La cantidad comercial se declara en texto. |
| Fondos, texturas y condensación | Recursos de arte pendientes de entrega. La plantilla reserva capas independientes y el editor permite cargar archivos locales. |
| Iluminación y sombras | CSS derivado de tokens en la app y la galería. Brand Studio las trata como capas separadas de las imágenes de producto. |

Storybook y Design Lab renderizan el mismo componente de imagen de React. Brand Studio consulta el registro de producto y puede incorporar un archivo local al proyecto. Registrar una foto nueva después de verificar recorte, etiqueta y contraste en los contextos del Image Lab.
