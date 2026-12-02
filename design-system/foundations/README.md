# Foundations de GIRA

La referencia inicial es la Home HTML V7 del commit `5d37b1c`. Los valores migrados al JSON se nombran por intención. El resto de medidas específicas permanece en la proyección de `styles.css` hasta que exista otra pantalla que justifique compartirlas.

| Fundación | Valores observados y uso |
| --- | --- |
| Color | Lienzo `#090c0b`, superficie `#0c0f0e`, texto `#f7f7f5`, secundario `#a9aeaa`. Reservar el lima `#caff00` para acción principal, foco, precio y estado activo. Texto oscuro sobre lima. |
| Tipografía | `system-ui, sans-serif` a 15 px. Cuerpo con línea 1.5. Marca de 36 px, inclinada, peso 950 y tracking −2 px. Titular del hero de 36 px, 1.06 e inclinado. Títulos secundarios de 20 px, etiquetas de 11–12 px. |
| Espaciado | El mock usa 2 px para marcas, 4/6/8 px para separaciones pequeñas, 12–22 px para gutters y padding, y 24/32 px en proporciones y radios. Conservar las medidas de contexto, como el offset de 14 px del hero. |
| Layout | Columna de hasta 480 px centrada. Gutter de 20 px y 12 px hasta 360 px. Dos columnas iguales para destacados, gap de 12 px. Un borde delimita la columna desde 700 px. |
| Arte | SVG original de botella con viewBox 150 × 320. Hero de al menos 320 px, botella de 135 × 275 px y área de arte en tarjetas de 150 px. Conservar la composición. El arte SVG es provisional y la fotografía final sigue la [dirección de arte](imagery.md). |
| Superficie | Radios de 24 px en el hero, 22 px en tarjetas, 28 px en acciones y 32 px en el dock. Bordes de 1 px y gradientes radiales discretos. La elevación se concentra en botellas y el arco del hero. |
| Interacción | Enlaces para destinos, botones para acciones locales. Estado activo por color y subrayado en el dock, foco visible de 2 px con offset, textos explícitos para stock. |
| Responsive y motion | Evitar desbordes a 320 px y contemplar safe area bajo el dock. La Home no tiene animaciones. El dock es fijo y el encabezado sticky, con capas separadas. |

El generador sustituye valores seleccionados de la hoja del prototipo por variables durante el build. Los JSON editables están en `design-system/tokens/`. Los CSS generados no se editan a mano. El mock mantiene su CSS canónico. Para cambios visuales aprobados, revisar React, Storybook, Brand Studio y la referencia HTML según el consumidor afectado.
