# Consolidación incremental de GIRA / Wolf Night

## Auditoría previa

- React ya tiene Home, catálogo, combos, detalle, carrito y biblioteca de imágenes. El simulador V7 sigue siendo dueño de checkout, validación de pago y administración.
- Las rutas históricas existen en la raíz estática o bajo `design-lab/`. La preview anterior añade React en `/react/`. El mapa V3 debe ensayarse en una salida separada porque la raíz pública hoy sirve otro artefacto.
- Hay fuentes JSON y generador de tokens. Studio, galería HTML y plantillas requieren contratos interoperables para consumirlos sin cambiar una edición previa.
- Brand Studio ya permite editar, guardar y cargar proyectos, además de exportar PNG. Canva requiere un diseño autorizado y una prueba de equivalencia editable.

## Etapas

1. Consolidar tokens, naming, contratos y superficies existentes. Mantener los originales y regenerar los adaptadores.
2. Refinar los packs y envases con los datos de V7. Crear una vista navegable del workflow usando rutas reales.
3. Versionar formatos y capas de Brand Studio. Habilitar el handoff según el diseño Canva disponible y conservar los proyectos y PNG.
4. Ensamblar las rutas V3 en la salida de evaluación. Ampliar el Hub y probar compatibilidad, interacción y fallos aislados antes de cualquier migración pública.

Los comandos, destinos y pasos de publicación se mantienen en [Deployment](deployment.md). El estado de conexiones externas debe reflejar evidencia de acceso y verificación.

## Estado verificado

- **PASS local.** Generación de tokens, TypeScript, ESLint, siete pruebas unitarias, compilación de ecosistema y Storybook, preview histórica y pruebas en Chrome. Los archivos raíz del simulador siguen iguales.
- **PASS compra.** Pack x6 de Brahma con dos envases propios, cargo de $8.000 por cuatro faltantes, persistencia en el carrito y traspaso al checkout V7. Workflow muestra el camino principal y las alternativas.
- **PASS Brand Studio.** Doce plantillas, cinco formatos, cambio de composición, exportación PNG, recuperación V2/V3 y carga local. El contrato exige una URL de edición Canva registrada para la combinación elegida.
- **PASS remoto.** El [borrador V3](https://6b12d4606ebe415587e09c6d--gira-app.netlify.app/dev-hub/) respondió en las rutas V3 y las compatibilidades verificadas en Chrome a 390 px. Storybook V3 mostró 27 entradas. La app comercial estable mantuvo su deploy y el [Storybook público temporal](https://gira-app.netlify.app/storybook/) respondió con 21 entradas.
- **Pendientes externos.** Diseños Canva aprobados y permisos para transferencia editable, fotografías originales y validación visual definitiva de Barlow Condensed y Roboto. V3 permanece como borrador de evaluación.
