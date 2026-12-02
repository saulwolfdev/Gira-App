import type { ProductImageKey } from "../../features/products/product-artwork";
import { ProductImage } from "../ui/product-image";

export function HomeHero({
  product,
  basePath,
}: {
  product: { image: ProductImageKey };
  basePath?: string;
}) {
  return (
    <section className="hero" aria-labelledby="home-title">
      <span className="pill">Combos</span>
      <h1 id="home-title">
        Que la noche
        <br />
        no se corte.
      </h1>
      <p>Elegí tu pack.</p>
      <ProductImage
        product={product.image}
        context="hero"
        basePath={basePath}
        alt=""
      />
    </section>
  );
}
