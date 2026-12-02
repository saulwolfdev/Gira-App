# Arquitectura de WOLF NIGHT / GIRA

| Entorno | Responsabilidad | Entrada |
| --- | --- | --- |
| Wolf Design System | Fundamentos, contratos, referencias, decisiones, tokens y generación CSS. | `design-system/` |
| Product UI | Componentes de la aplicación y composición de pantallas en React. | `src/components/`, `src/features/`, `src/app/` |
| Design Lab | Prototipos originales y experimentos React. | `/design-lab/index.html`, `/lab/` |
| Storybook | Historias y documentación visual de los componentes del producto. | `.storybook/`, `stories/` |
| Brand Studio | Vista de marca y exportación local de su arte SVG. | `/brand-studio/index.html` |

## Límites y propiedad del estado

La Home React compone la interfaz de entrada, el hero, los packs y la navegación. Las acciones de compra, seguimiento y operación permanecen en el simulador y se abren mediante enlaces. El HTML cliente y el HTML admin son puntos de entrada separados que usan el JS y el CSS históricos. Los scripts de preparación generan copias servibles de esos recursos. Editar la fuente original para corregir un problema del demo.

La presentación de marca y los experimentos React consumen el CSS generado a partir de los tokens compartidos. Reservar estilos y los fixtures de un experimento en su propia entrada hasta que el patrón tenga un contrato aprobado. Conservar la identidad y el comportamiento comprobado al promover el experimento a Product UI.

## Contratos y patrones de implementación

- **Composición.** Un componente `ui` posee semántica, presentación y variantes; uno `composite` organiza varias piezas para resolver una interacción o bloque habitual. Una feature aplica el contenido y los destinos de negocio. Importar las mismas piezas en las historias cuando aporten valor.
- **Acción y navegación.** Usar enlace para cambiar de destino y botón para cambiar estado. Nombrar controles con texto visible o `aria-label` cuando solo tengan icono. Mantener foco visible y un estado activo perceptible en navegación.
- **Pack.** El bloque muestra nombre del producto, cantidad de unidades, precio y estado de stock. En el mock, la compra y la reserva se resuelven con sus reglas existentes. Una tarjeta de inicio delega en el detalle para elegir pack y envases.
- **Estados.** Definir qué estados necesita cada componente, incluyendo deshabilitado y foco cuando correspondan. Para un futuro paso de compra, documentar además vacío, carga, error y recuperación antes de conectar persistencia. Probar los estados en el entorno que tenga la lógica.
- **Datos.** El mock mantiene preferencias y vista por pestaña y comparte los datos demo de pedidos y operaciones mediante `localStorage`. El adaptador Firebase está separado para una fase posterior. Una integración futura requiere reglas, autenticación y verificación por rol antes de enlazarla con compras.

La [guía de VS Code](vscode.md) recorre los archivos de esta arquitectura. El [inventario de rutas](deployment.md) describe las diferencias entre cada contexto de publicación.
