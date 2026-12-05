# Sistema de imágenes V6

Los originales se conservan byte a byte en `public/assets/products/`. Las vías de presentación son PNG y WebP aislados mediante una máscara de silueta. La máscara se aplica al alfa, con el lienzo y los píxeles interiores intactos. Mantiene proporciones, etiqueta y condensación y elimina el suelo visible de los originales. El registro guarda ambos formatos de presentación y la referencia original. Siempre comprobar el encuadre sobre una cuadrícula alfa, carbón y superficie elevada.

La iluminación ambiental se aplica en CSS por separado. Usar None para miniaturas discretas, Subtle para cards, Medium para composición y Hero para la imagen destacada. Reservar clipping para el fondo de una superficie y permitir que la botella sobresalga por arriba. Usar [Image Lab](https://gira-app.netlify.app/lab/images/) para revisar escala, desborde y contraste.
