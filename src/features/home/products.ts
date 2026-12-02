import { productArtwork } from "../products/product-artwork";

// Datos mock de los dos packs destacados en la Home HTML V7.
export const featuredProducts = [
  {
    id: 0,
    name: productArtwork.heineken.name,
    image: "heineken",
    price: 24000,
    packSize: 3,
  },
  {
    id: 1,
    name: productArtwork.brahma.name,
    image: "brahma",
    price: 18000,
    packSize: 3,
  },
] as const;
