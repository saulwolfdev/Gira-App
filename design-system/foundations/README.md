# Foundations de GIRA

La capa comercial React usa carbón, superficies tenues y lima como acento. La Home HTML V7 continúa como referencia funcional del simulador. Sus valores de compatibilidad siguen en los mismos JSON, junto con los roles comerciales.

## Identidad y naming

`identity.commercial-name` identifica el nombre comercial GIRA. `identity.concept-name` conserva Wolf Night como origen creativo y `identity.tagline` contiene la frase de marca. Estos valores viven en `design-system/tokens/semantic.json` y se proyectan en el JSON descargable, el CSS y el contrato histórico. El logotipo y los recursos gráficos se cambian por sus identificadores de biblioteca. Las composiciones que usan nombre editable pueden cambiar de naming sin cambiar las decisiones de color, ritmo y superficie.

## Color y superficies

| Rol comercial | Token | Uso |
| --- | --- | --- |
| Lienzo | `--color-commerce-canvas` | Fondo de página. |
| Superficie y superficie elevada | `--color-commerce-surface`, `--color-commerce-raised` | Tarjetas, encabezado y controles agrupados. |
| Marca | `--color-accent`, `--color-on-accent` | Acción primaria, precio o foco. Texto oscuro sobre lima. |
| Selección | `--color-commerce-subtle` | Fondo de selección con etiqueta y borde visibles. |
| Texto principal, secundario y atenuado | `--color-commerce-text`, `--color-commerce-secondary`, `--color-commerce-muted` | Nombre y acción, contexto, metadatos. Sobre la superficie de selección usar texto principal o secundario. |
| Borde y overlay | `--color-commerce-border`, `--color-commerce-overlay` | Divisiones tenues y velo detrás de una superficie modal. |
| Éxito, atención, error e información | `--color-success`, `--color-warning`, `--color-error`, `--color-information` | Respuesta funcional acompañada de texto o icono con nombre accesible. Mantener el lima para la jerarquía de marca. |
| Series de datos | `--color-data-cyan`, `--color-data-violet` | Distinguir series con texto, formas o patrones además del color. Usar eje y leyenda con contraste suficiente. |

En los sólidos, el texto principal sobre lienzo llega a 18,30:1, texto secundario sobre selección a 5,40:1, texto atenuado sobre superficie elevada a 4,77:1 y texto oscuro sobre lima a 15,88:1. El texto atenuado sobre selección llega a 3,74:1 y queda fuera de los pares admitidos para texto normal. Revisar también el punto más luminoso detrás del texto cuando el fondo tenga gradientes. El borde tenue delimita superficies decorativas y el foco usa un indicador lima de 2 px con separación. [WCAG 2.2, contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

`--gradient-commerce-surface` sostiene la profundidad base. Los halos `--gradient-commerce-ambient` y `--gradient-commerce-product` viven en capas decorativas separadas del contenido y del estado seleccionado. El gradiente `--gradient-commerce-selected` acompaña al indicador funcional y `--gradient-commerce-action` resalta la acción primaria. Reservar `--shadow-commerce-soft` para elevación y `--shadow-commerce-contact` para el área de contacto de la botella. La fotografía, el halo y la sombra son capas independientes. [Guía de imágenes](imagery.md)

## Tipografía, ritmo y movimiento

- **Familia.** Barlow Condensed para títulos y Roboto para cuerpo son la propuesta actual del Studio y se pueden probar en la story de tipografía. Sus pilas salen de los mismos tokens y usan Arial y sans-serif si las familias propuestas no están instaladas. React comercial conserva `system-ui` hasta que se valide visualmente la adopción. El titular comercial usa peso 800, interlineado 1,04 e inclinación editorial. Los subtítulos usan el interlineado de encabezado de 1,14 y el cuerpo conserva 1,5.
- **Escala.** Display XL 48 px, Display 40 px, H1 32 px, H2 24 px, H3 20 px, cuerpo 16 px, cuerpo pequeño 14 px, etiqueta 12 px y caption 11 px. Los roles `--type-*` permiten adaptar el tamaño al ancho disponible. Reservar el tracking compacto para titulares y precios.
- **Ritmo.** La escala `--space-*` usa 2, 4, 6, 8, 12, 16, 24, 32, 48 y 64 px. Los radios `--radius-*` son 8, 12, 16, 20, 24, 32 px y full. Usar radios moderados en bloques y full en controles de selección. Las acciones primarias y los iconos interactivos tienen como referencia `--size-control` de 44 px.
- **Grilla y navegación.** Una columna cuando el espacio táctil o la lectura lo requieran, rejillas fluidas a mayor ancho y safe area real bajo el dock. Mantener el halo o arte desbordado dentro de su contenedor de composición.
- **Alturas, encuadre e iconos.** Los formatos de comunicación usan `format.<perfil>.width` y `format.<perfil>.height` para reproducir el encuadre en CSS o como medidas de plantilla. El icono va acompañado de etiqueta cuando hay espacio y necesita nombre accesible cuando inicia una acción sin texto visible. Los controles compactos y principales se ajustan al medio y a la disponibilidad de espacio.
- **Movimiento.** `--motion-fast` vale 140 ms para respuesta de control y `--motion-standard` 220 ms para cambios de superficie. Las transiciones de carácter decorativo se desactivan con `prefers-reduced-motion`.

## Cadena de consumo

Los archivos editables de todos los entornos están en `design-system/tokens/`. Los primitivos describen valores, los semánticos describen roles y `components.json` contiene medidas de componentes. `npm run tokens:generate` publica el paquete de capas en `public/tokens.generated.json` y CSS para React, Tailwind, Storybook y el laboratorio.

Studio y la galería HTML usan `studio/foundations.generated.css` con alias para sus variables anteriores. `design-system/tokens.json` conserva la forma del contrato histórico v2 para la galería y para intercambiar dimensiones y referencias de plantillas. Ambos artefactos se regeneran desde los JSON fuente y se versionan para que las rutas HTML directas funcionen con un checkout del repositorio. Los archivos derivados se actualizan por el generador.

En Storybook, **GIRA / Foundations / Comercio** permite recorrer la paleta, la escala tipográfica, los efectos y el ritmo. Al variar un JSON, regenerar y verificar las pantallas que consumen ese rol.
