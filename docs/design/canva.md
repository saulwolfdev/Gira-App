# Canva desde Brand Studio

El Studio exporta un PPTX importable con capas separadas. La carpeta GIRA-BRAND y el diseño Feed se abren como accesos independientes. El conector de Canva de Codex permitió comprobar ambas referencias.

La importación directa desde el navegador queda pendiente de registrar o vincular la aplicación GIRA en Canva Developers, configurar su redirect y habilitar el consentimiento OAuth con el permiso de escritura. El intercambio de tokens requiere un backend con los secretos del proyecto. El diseño importado tendría un nuevo identificador y se abriría con la URL de edición devuelta por Canva.

- [Autenticación](https://www.canva.dev/docs/apps/rest-apis/authentication/)
- [Importación de un diseño](https://www.canva.dev/docs/apps/rest-apis/reference/design-imports/create-design-import-job/)
