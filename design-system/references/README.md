# Referencias de diseño e implementación

La [dirección artística de GIRA](art-direction.md) define cómo aplicar las capturas adjuntas a React. El prototipo HTML documenta la navegación y las reglas funcionales existentes. Consultá las siguientes referencias al resolver contratos, estados, composición y verificación.

| Referencia | Aporte | Cuándo consultarla |
| --- | --- | --- |
| [IBM Carbon · Component checklist](https://www.carbondesignsystem.com/getting-started/contributing/component-checklist) | Criterios para tokens, estados, documentación y pruebas del componente. | Antes de declarar un componente estable. |
| [Adobe Spectrum · Foundations](https://spectrum.adobe.com/) | Roles visuales, escalas, espaciado y criterios para aplicar fundamentos. | Al conciliar una escala o definir cuándo usar un token. |
| [Atlassian Design · Tokens](https://atlassian.design/foundations/tokens/) | Roles semánticos con un origen común en diseño y código. | Al decidir si una variante de superficie, texto o estado necesita un rol compartido. |
| [shadcn/ui](https://ui.shadcn.com/) | Composición, variantes y código mantenido dentro del proyecto. | Al evaluar una pieza reutilizable que convenga adaptar a Wolf. |
| [Radix UI · Accessibility](https://www.radix-ui.com/primitives/docs/overview/accessibility) | Primitivas para manejar foco, teclado y semántica de widgets complejos. | Antes de implementar un diálogo, un menú o un control compuesto. |
| [Tailwind CSS · Theme variables](https://tailwindcss.com/docs/theme) | Exposición de tokens del tema como utilidades y variables CSS. | Al conectar roles del sistema con utilidades. |
| [React · Thinking in React](https://react.dev/learn/thinking-in-react) | Jerarquía de componentes, props y propiedad de estado. | Al descomponer una pantalla o decidir dónde vive su estado. |
| [Next.js · App Router](https://nextjs.org/docs/app) | Rutas, layouts y responsabilidades de servidor y cliente. | Al crear una pantalla, incorporar interactividad o preparar su exportación. |
| [Storybook · Writing stories](https://storybook.js.org/docs/writing-stories) | Historias reproducibles con argumentos, variantes y estados. | Al documentar y evaluar un componente real aislado. |
| [Apple HIG · Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility) | Jerarquía perceptible, tamaño de objetivos táctiles y alternativas a señales exclusivamente cromáticas. | Al revisar acciones móviles, iconos interactivos y selección de packs. |
| [Material Design 3 · Roles y tematización accesible](https://developer.android.com/codelabs/m3-design-theming) | Combinaciones de superficie y contenido, jerarquía de énfasis y roles cromáticos. | Al revisar gradientes, estados seleccionados y contraste. |
| [Design Tokens Community Group](https://www.designtokens.org/) | Modelo de intercambio para nombres, valores tipados y referencias. | Al definir el formato, resolver alias o agregar un generador. |
| [Nielsen Norman Group · 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) | Estado visible, control del usuario y recuperación ante errores. | Al evaluar navegación, checkout, mensajes y escenarios alternativos. |
| [W3C · WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) | Criterios para contraste, foco, legibilidad y uso con teclado. | Al revisar cada variante y pantalla antes del release. |
| [W3C · ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) | Patrones y expectativas de interacción para widgets complejos. | Cuando HTML nativo por sí solo no resuelve el patrón requerido. |
