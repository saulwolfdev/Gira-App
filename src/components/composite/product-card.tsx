import type { ProductImageKey } from "../../features/products/product-artwork";
import { ProductImage } from "../ui/product-image";

interface ProductCardProps {
  product: {
    image: ProductImageKey;
    name: string;
    price: number;
    packSize: number;
  };
  href: string;
  basePath?: string;
  available?: boolean;
  variant?: "lab" | "store";
  showArtwork?: boolean;
}

const numberFormat = new Intl.NumberFormat("es-AR");

export function ProductCard({
  product,
  href,
  basePath,
  available = true,
  variant = "lab",
  showArtwork = true,
}: ProductCardProps) {
  if (variant === "store") {
    return (
      <a className="store-feature-card" href={href}>
        {showArtwork && (
          <div className="store-feature-art">
            <ProductImage
              product={product.image}
              context="card"
              basePath={basePath}
              alt=""
            />
          </div>
        )}
        <span>
          <strong>{product.name}</strong>
          <small>{available ? "Pack x" + product.packSize : "Sin stock"}</small>
          <span className="store-feature-card-price">
            ${numberFormat.format(product.price)}
          </span>
        </span>
      </a>
    );
  }
  return (
    <a className="tile" href={href}>
      <div className="art">
        <ProductImage
          product={product.image}
          context="card"
          basePath={basePath}
          alt=""
        />
      </div>
      <b>{product.name}</b>
      <small>Pack x{product.packSize}</small>
      <div className="price">$ {numberFormat.format(product.price)}</div>
      <p className="tiny">{available ? "Ver pack →" : "Sin stock"}</p>
    </a>
  );
}
