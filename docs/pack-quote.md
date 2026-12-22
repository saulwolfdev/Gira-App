# GIRA · Una intención, dos recorridos

[Dev Hub](https://gira-app.netlify.app/dev-hub/) · [Contrato visual](https://gira-app.netlify.app/dev-hub/design-system/) · [Variantes editables](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=14-41) · [Prompts en APP](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=14-107)

## Pedido hablado

> Quiero saber cuánto me sale el pack de seis antes de agregarlo. Si el stock baja a cinco, avisame y dejame elegir tres. No cambies el pedido por mí.

## Prompt de contexto compartido

> Trabajá en GIRA. Primero leé design-system/foundations/README.md, src/features/commerce/catalog.ts, commerce-ui.tsx y commerce.css. Buscá PackQuote y PackSelector antes de crear archivos. Identificá qué decide el catálogo, qué decide la vista y qué falta confirmar. Devolvé el contrato y una matriz de estados. Conservá el lenguaje visual comercial. No modifiques checkout, inventario ni pagos. Si una regla contradice el código, documentá el conflicto antes de avanzar.

El catálogo fija los tamaños y calcula el descuento. Multiplicar 6 × $6.000 daría $36.000 y rompería el ejemplo. El valor esperado es $34.000. La vista conserva la intención del usuario mientras cambia la disponibilidad y solo muestra un subtotal cuando es válida. Si el stock vuelve, la elección original vuelve a ser válida salvo que el usuario ya la haya cambiado. Cambiar de producto reinicia la elección.

```json
{
  "component": "PackQuote",
  "productSlug": "brahma",
  "initialSize": 6,
  "variant": "compact",
  "cases": [
    {"available": 24, "checked": 6, "subtotalARS": 34000},
    {"available": 5, "checked": null, "subtotalARS": null},
    {"available": 0, "checked": null, "subtotalARS": null}
  ]
}
```

Este JSON es una especificación de prueba. Resolvemos el slug a un objeto Product y entregamos available como dato externo. Los importes representan resultados esperados del simulador. El componente no reserva unidades.

## Recorrido A · Intención → contrato → Figma → código

> Usá el contrato de arriba. En APP localizá el set PackQuote 14:102. Instanciá sus variantes en el área libre, reutilizando instancias si existen. Conservá Auto Layout, ancho 384, padding y separación 16, radio 20 y tres columnas con separación 4. Selección en lima con borde, falta de stock con texto y borde discontinuo. Mostrá cantidad, precio y descuento en líneas distintas. Devolvé enlaces a los nodos y una captura. Si no hay permiso de escritura, indicá qué quedó pendiente.

> Traducí cada variante a una historia con datos del catálogo. Reutilizá PackSelector y su grupo de radios. Si la elección es inválida, pasá null, anunciá el motivo con role=status y ocultá el subtotal. Aplicá packPrice y formatPrice. No copies las fórmulas ni el CSS interno del selector. Mantené la variante visual con ProductImage. Hacé el cambio mínimo en una rama y mostrámelo antes de fusionar.

## Recorrido B · Código → contrato → Figma

> Partí de PackQuote y las historias. Extraé props, casos, restricciones y tokens CSS. Compará la salida de Disponible, Limitado y Agotado con las variantes de APP. Informá cada diferencia con valor observado y esperado. Si cambia el catálogo, actualizá el contrato de ejemplo, las historias y las etiquetas de Figma luego de confirmar la regla. No vuelvas a crear el set ni dupliques variables.

## Prompt de revisión

> Abrí Storybook y verificá el grupo por teclado y puntero. Con 24 unidades comprobá x3, x6 y x12 por $18.000, $34.000 y $68.000. Bajá available a 5 con x6 seleccionado. Comprobá que no haya radio marcado ni subtotal, elegí x3 y revisá el importe. Bajá a 0 y comprobá que todas las opciones estén deshabilitadas. Repetí con Heineken, que cuesta $48.000 para x6. Probá 320, 390 y 768 px, foco visible y zoom al 200 %. Entregá evidencia por caso y diferenciá lo ejecutado de lo pendiente.

Con Node 24 ejecutá npm ci, npm run typecheck, npm test y npm run storybook. Abrí GIRA → Producto → Cotización de pack. Limitado conserva el estado inicial para comparar con Figma. Recuperacion ejecuta una interacción y termina en x3. Usá el control available para simular cambios en vivo. La fuente de sistema del navegador puede diferir de Roboto en Figma. La correspondencia se revisa mediante el contrato y las capturas, sin sincronización automática.

## Atomic Design en el lienzo APP y en código

[Átomos, moléculas y organismos](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=16-41) · [Plantilla y página](https://www.figma.com/design/daJSsBW6eUTIgjVC4CQw89/GIRA-APP-DESIGN?node-id=16-241) · [Preparar el prompt en Labs](https://laboratorio-de-ideas.netlify.app/labs/#gira)

| Nivel | Pieza | Responsabilidad |
|---|---|---|
| Átomo | PackPrice | Formatear el importe recibido. |
| Molécula | PackSelector | Agrupar los radios y comunicar disponibilidad y precio. |
| Organismo | PackQuote | Mantener la elección y anunciar el subtotal válido. |
| Plantilla | PackDetailTemplate | Distribuir marca, título, contenido y aclaración de envío. |
| Página de ejemplo | PackDetailPage | Presentar la plantilla con datos de la historia Pagina. |

En Storybook abrí Pagina y cambiá available de 5 a 24. La selección inicial x6 vuelve a estar habilitada. Si antes elegiste x3 debe conservarse. Esta página de ejemplo vive en Storybook y no reemplaza el detalle de compra de la tienda.
