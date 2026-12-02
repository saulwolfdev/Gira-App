import registry from "../../../public/assets/product-images.json";

export interface ProductPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

interface ProductArtwork {
  name: string;
  placeholder: { glass: string; label: string };
  photo: ProductPhoto | null;
}

export type ProductImageKey = keyof typeof registry;
export const productArtwork: Readonly<Record<ProductImageKey, ProductArtwork>> =
  registry;
