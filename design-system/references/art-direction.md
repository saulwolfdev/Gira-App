# Dirección artística de GIRA

La Home comercial de GIRA usa superficies carbón, luz ambiental contenida y acentos lima para facilitar la exploración de productos y el acceso a compra. La composición debe sostener la jerarquía con fotografía, con un placeholder y con el espacio de arte vacío.

## Referencias principales

| Referencia | Decisión aplicable |
| --- | --- |
| [Home GIRA oscura](visual/01-home-gira-oscura.png) | Marca y carrito accesibles en el encabezado. La ubicación antecede a un destacado editorial con precio y acción. Combos, ofertas y destacados continúan el recorrido. |
| [Catálogo oscuro](visual/02-catalogo-oscuro.png) | Separar categorías de la grilla, mantener claros los estados seleccionados y dar peso al nombre y al precio. Adaptar a una columna si las tarjetas dejan de ser legibles. |
| [Detalle Brahma](visual/03-detalle-brahma.png) | Producto alto y lateral, nombre dominante y precio claro antes de la acción. La iluminación acompaña la silueta sin cruzar áreas esenciales de lectura. |
| [Detalle Heineken](visual/04-detalle-heineken.png) | Superposición controlada de arte y superficie, con espacio suficiente para precio, acción y datos de entrega. |
| [Selector de packs](visual/05-selector-de-packs-heineken-y-brahma.png) | Opciones con cantidad y precio, selección identificable y acción separada. Conservar los packs de 3, 6 y 12 unidades de la misma cerveza. |
| [Pantalla de combos](visual/06-combos-cerveceros.png) | Fichas con arte, contenido y precio en una lectura corta. El simulador y las reglas vigentes determinan qué packs se muestran y cómo se calculan. |

## Referencias complementarias

| Referencia | Uso |
| --- | --- |
| [Serie oscura Brahma](../../docs/design/references/gira-primary-visual-reference.png) | Continuidad entre portada, catálogo y detalle a través de la escala de la botella, los contrastes y la reserva de espacio negativo. |
| [Exploración de composición amarilla](../../docs/design/references/gira-composition-reference.jpg) | Extracción de principios de superposición, escala y profundidad. La paleta comercial de GIRA sigue siendo carbón y lima. |
| [Exploración con transición clara](visual/09-exploracion-transicion-clara.png) | Referencia de jerarquía editorial y espacio negativo. La propuesta de tema claro queda fuera de esta iteración. |

## Traducción a la interfaz

- **Composición.** Reservar el mayor contraste a marca, producto, precio y acciones. Mantener un espacio estable para el arte y permitir que sobresalga de su plano cuando la composición lo requiera. El desborde queda limitado a la región visual.
- **Tipografía.** Aplicar inclinación editorial al destacado y el detalle cuando refuerce la lectura. Usar una voz más neutra en navegación, formularios y precios secundarios. Ajustar la escala a la pantalla y al contenido real.
- **Superficies.** Usar cambios tonales y bordes sutiles para revelar capas. Reservar el lima intenso para la acción primaria, el precio destacado y los estados que requieran atención. Acompañar los estados seleccionados con contorno, texto o semántica accesible.
- **Arte.** Mantener contacto, iluminación y gradientes en CSS. Incorporar fotografías aprobadas mediante el registro de assets y comprobar su efecto en el [Image Lab](../../src/app/lab/images/page.tsx). Ver el criterio oficial de [Imagery](../foundations/imagery.md).
- **Navegación.** Mantener acciones distinguibles, foco visible y objetivos táctiles amplios. Ubicar el dock dentro de las áreas seguras reales. Los elementos de sistema operativo visibles en las capturas pertenecen al mock.
- **Compra.** Confirmar cantidades, promociones, ubicación, stock y cobertura según el simulador. Las cifras, marcas combinadas y ubicaciones de las capturas ilustran la composición.

Las nueve capturas se conservaron byte a byte con nombres descriptivos. Su SHA-256 confirma que son referencias distintas. El directorio está reservado para documentación visual. Las imágenes completas y sus recortes quedan fuera de los assets de interfaz y de producto.
