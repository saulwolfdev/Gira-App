# Contrato de plantillas de Brand Studio

[brand-studio.json](brand-studio.json) es el contrato V3 del editor. Cada plantilla tiene un identificador estable, una composición, campos de contenido y un mapa de enlaces verificados de Canva por formato. El contrato y el [registro de dimensiones y marca](../tokens.json) se usan juntos. Las dimensiones provienen del generador de tokens y el Canvas lee las variables CSS de marca en tiempo de ejecución.

## Capas y composición

- El origen es la esquina superior izquierda. Las coordenadas son fracciones del ancho o el alto y se convierten a píxeles con las dimensiones del formato.
- Cada capa declara su identificador, tipo y orden. Las capas de producto y fondo usan fotos independientes. Las demás definen roles de texto, color o efecto.
- Las composiciones controlan anclajes, ancho del área de texto, alineación y posición del producto y del halo. El editor permite ajustar posición, escala, recorte, transparencia, margen y efecto.
- El proyecto V3 guarda valores editados, dimensiones resueltas y las imágenes locales en PNG. El editor recupera proyectos V2 y V3. La exportación PNG genera una imagen compuesta que se puede compartir.

## Vincular diseños de Canva

1. Prepará un diseño editable nativo de Canva para cada combinación de plantilla y formato que deba estar disponible.
2. Verificá dimensiones, tipografías, posiciones, recursos, orden de capas, sombras y degradados. Compará su render con el PNG de Brand Studio. Revisá los estados con producto y sin producto.
3. Obtené la URL de edición desde Canva, copiándola de **Compartir** con permisos apropiados o usando el campo `edit_url` de la API. Registrala en `templates[].canva[formato]`. El botón **Continuar en Canva** abrirá esa URL solo para la combinación vinculada.
4. Para transferencia dinámica, la integración necesitaría una identidad autorizada y un backend que use OAuth. Según las capacidades y permisos disponibles, las alternativas son importar un archivo admitido con elementos editables o aplicar Autofill sobre una plantilla con campos etiquetados. Autofill puede cubrir campos declarados; la paridad de las capas y efectos se verifica en Canva. El JSON de Brand Studio funciona como contrato para esa integración.

La búsqueda de diseños disponibles no identificó una plantilla GIRA verificable. Los enlaces quedan vacíos y el botón deshabilitado hasta que haya una plantilla y un formato vinculados. Los proyectos locales y su exportación siguen disponibles. Las fotografías se toman del registro común cuando hay una versión aprobada, o se pueden incorporar como archivo local.

Fuentes oficiales de Canva [URLs de edición](https://www.canva.dev/docs/apps/rest-apis/reference/designs/) · [Importación editable](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/) · [Autofill](https://www.canva.dev/docs/apps/rest-apis/autofill-guide/) · [Acceso y permisos](https://www.canva.dev/docs/apps/mcp/access/)
