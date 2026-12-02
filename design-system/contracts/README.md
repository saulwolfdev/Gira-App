# Contratos iniciales

- `ActionLink` recibe un destino y una variante primaria o secundaria. Las transiciones locales o mutaciones usan botones. La acción principal de la Home abre el catálogo simulado.
- `ProductCard` recibe nombre, apariencia de botella, precio del pack, cantidad y destino. Puede mostrar agotado sin invalidar la navegación al detalle.
- `HomeHero` compone el titular, la etiqueta de categoría y el arte compartido. La botella es decorativa para lectores de pantalla cuando la composición ya tiene un nombre textual.
- `HomeNavigation` mantiene el orden y los nombres de la navegación V7. La Home React muestra el conjunto inicial de la demo y enlaza los flujos y escenarios al cliente simulado. Las URLs del puente están acotadas a vistas públicas.
- `Bottle` usa un ID por instancia para que sus gradientes funcionen al renderizar varias botellas juntas.

Los tipos de props y las stories son el contrato ejecutable. Revisar primero los componentes existentes antes de introducir variantes.
