// Stable IDs match the V7 simulator's cart and stock records.
export const products = [
  {
    id: 0,
    slug: "heineken",
    name: "Heineken",
    price: 8000,
    stock: 24,
    exchange: true,
  },
  {
    id: 1,
    slug: "brahma",
    name: "Brahma",
    price: 6000,
    stock: 24,
    exchange: true,
  },
  {
    id: 2,
    slug: "stella-artois",
    name: "Stella Artois",
    price: 8000,
    stock: 24,
    exchange: true,
  },
  {
    id: 3,
    slug: "corona",
    name: "Corona",
    price: 9000,
    stock: 24,
    exchange: false,
  },
  {
    id: 4,
    slug: "quilmes",
    name: "Quilmes",
    price: 6000,
    stock: 24,
    exchange: true,
  },
  {
    id: 5,
    slug: "miller",
    name: "Miller",
    price: 7000,
    stock: 0,
    exchange: true,
  },
] as const;

export const activeProducts = [products[1], products[0]] as const;

export function isActiveProduct(product: Product) {
  return activeProducts.some(({ id }) => id === product.id);
}

export const packSizes = [3, 6, 12] as const;
export type PackSize = (typeof packSizes)[number];
export type Product = (typeof products)[number];
export type ProductSlug = Product["slug"];

const prices = new Intl.NumberFormat("es-AR");

export function formatPrice(price: number) {
  return "$" + prices.format(price);
}

export function packPrice(product: Product, size: PackSize) {
  return product.slug === "brahma" && size > 3
    ? 34000 * (size / 6)
    : product.price * size;
}

export function productHref(
  basePath: string,
  slug: ProductSlug,
  size?: PackSize,
) {
  return basePath + "/producto/" + slug + "/" + (size ? "?pack=" + size : "");
}

export function isPackSize(value: unknown): value is PackSize {
  return value === 3 || value === 6 || value === 12;
}

export const deliveryZones = [
  "José León Suárez",
  "Villa Ballester",
  "Villa Adelina",
  "Boulogne",
  "Olivos",
  "Vicente López",
  "San Isidro",
  "Otra localidad",
] as const;
