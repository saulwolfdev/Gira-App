# Contrato de plantillas de Brand Studio

[brand-studio.json](brand-studio.json) es el contrato V3 del editor. Cada plantilla tiene un identificador estable, una composición, campos de contenido y un mapa de enlaces verificados de Canva por formato. El contrato y el [registro de dimensiones y marca](../tokens.json) se usan juntos. Las dimensiones provienen del generador de tokens y el Canvas lee las variables CSS de marca en tiempo de ejecución.

## Capas y composición

- El origen es la esquina superior izquierda. Las coordenadas son fracciones del ancho o el alto y se convierten a píxeles con las dimensiones del formato.
- Cada capa declara su identificador, tipo y orden. Las capas de producto y fondo usan fotos independientes. Las demás definen roles de texto, color o efecto.
- Las composiciones controlan anclajes, ancho del área de texto, alineación y posición del producto y del halo. El editor permite ajustar posición, escala, recorte, transparencia, margen y efecto.
- El proyecto V3 guarda valores editados, dimensiones resueltas y las imágenes locales en PNG. El editor recupera proyectos V2 y V3. La exportación PNG genera una imagen compuesta que se puede compartir.

## Continuar en Canva

1. Abrí Brand Studio, elegí una plantilla y un formato y armá la pieza. Brahma Chopp y Heineken aparecen en la biblioteca desde el registro común. También podés cargar una imagen local.
2. Elegí **Continuar en Canva · PPTX editable**. El archivo contiene una diapositiva de las dimensiones elegidas, textos editables, color de fondo como forma y fotografías y efectos separados, en el orden actual de la composición. El producto conserva el recorte, la rotación, la opacidad y el halo visibles en la exportación. Canva podrá mover, sustituir o escalar esas imágenes como objetos; los efectos fotográficos dentro de cada capa raster mantienen su apariencia.
3. Importá el archivo PPTX en Canva para crear un diseño nuevo. Revisá tipografías y espaciado en el importador. Si elegiste Feed, **Abrir referencia Feed en Canva** abre el documento de referencia facilitado, como acceso independiente. El importador no aplica los cambios automáticamente a ese documento.

Podés guardar enlaces por plantilla en `templates[].canva[formato]`; la referencia común se registra en `canvaReference[formato]`. La descarga editable funciona también en formatos sin referencia. La exportación PNG sigue disponible para obtener una copia plana de la pieza.

**Alcance de la conexión.** Brand Studio corre como sitio estático y no contiene credenciales de Canva. Automatizar la creación desde el botón requeriría una conexión OAuth autorizada y un backend que inicie la importación, consulte su resultado y entregue la URL del nuevo diseño. La verificación local cubre el archivo descargado; la equivalencia visual en el importador requiere revisión en Canva.

Fuentes oficiales de Canva [Importar PowerPoint en Canva](https://www.canva.com/es_es/help/powerpoint-import/) · [API de importación de diseños](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/).
