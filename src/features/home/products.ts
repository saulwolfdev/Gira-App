import { packPrice, products, type Product } from "../commerce/catalog";

function featuredPack(product: Product) {
  return {
    id: product.id,
    name: product.name,
    image: product.slug,
    price: packPrice(product, 3),
    packSize: 3,
  };
}

export const featuredProducts = [
  featuredPack(products[0]),
  featuredPack(products[1]),
] as const;
export const moreProducts = [
  featuredPack(products[0]),
  featuredPack(products[4]),
] as const;
