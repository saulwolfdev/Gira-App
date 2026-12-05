import registry from "../../../public/assets/product-images.json";

export interface ProductPhoto {
  src: string;
  optimizedSrc?: string;
  width: number;
  height: number;
  alt: string;
  presentation?: {
    position?: string;
    scale?: number;
    glow?: string;
    fadeFoot?: boolean;
  };
}

interface ProductArtwork {
  id?: string;
  name: string;
  active: boolean;
  capacityMl?: number;
  placeholder: { glass: string; label: string };
  photo: ProductPhoto | null;
}

export type ProductImageKey = keyof typeof registry;
type RegisteredId<Entry> = Entry extends { id: infer Id extends string }
  ? Id
  : never;
export type ProductImageId =
  ProductImageKey | RegisteredId<(typeof registry)[ProductImageKey]>;
export const productArtwork: Readonly<Record<ProductImageKey, ProductArtwork>> =
  registry;

export function artworkFor(id: ProductImageId) {
  if (Object.hasOwn(productArtwork, id))
    return productArtwork[id as ProductImageKey];
  return Object.values(productArtwork).find((entry) => entry.id === id);
}
