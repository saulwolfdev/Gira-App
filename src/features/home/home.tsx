import { Icon } from "../../components/ui/icon";
import { ProductImage } from "../../components/ui/product-image";
import { ProductCard } from "../../components/composite/product-card";
import { LocationSelector } from "./store-controls";
import { StoreShell } from "./store-shell";
import { featuredProducts, moreProducts } from "./products";

const featured = featuredProducts[1];
const money = new Intl.NumberFormat("es-AR");

export function Home({
  basePath,
  showArtwork = true,
}: {
  basePath: string;
  showArtwork?: boolean;
}) {
  return (
    <StoreShell basePath={basePath} active="home">
      <LocationSelector />
      <section
        className="store-hero"
        aria-labelledby="featured-title"
        data-artwork={showArtwork}
      >
        <div className="store-hero-copy">
          <p className="store-eyebrow">Delivery nocturno</p>
          <h1 id="featured-title">
            Brahma <span>Chopp</span>
          </h1>
          <p className="store-hero-pack">Pack x{featured.packSize} · 1 litro</p>
          <p className="store-hero-price">${money.format(featured.price)}</p>
          <a className="store-primary" href={basePath + "/producto/brahma/"}>
            Elegir pack <Icon name="forward" />
          </a>
        </div>
        {showArtwork && (
          <div className="store-hero-art">
            <ProductImage
              product={featured.image}
              basePath={basePath}
              context="campaign"
              alt=""
            />
          </div>
        )}
      </section>

      <div className="store-shortcuts" aria-label="Combos y ofertas">
        <a href={basePath + "/combos/"}>
          <Icon name="box" />
          <span>
            <strong>Combos</strong>
            <small>Packs de 3, 6 y 12</small>
          </span>
          <Icon name="forward" />
        </a>
        <a href={basePath + "/combos/?ofertas=1"}>
          <Icon name="tag" />
          <span>
            <strong>Ofertas</strong>
            <small>Packs con descuento</small>
          </span>
          <Icon name="forward" />
        </a>
      </div>

      <section aria-labelledby="featured-products">
        <div className="store-section-heading">
          <h2 id="featured-products">Más bebidas</h2>
          <a href={basePath + "/productos/"}>
            Ver todas <Icon name="forward" />
          </a>
        </div>
        <div className="store-featured-grid">
          {moreProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              basePath={basePath}
              variant="store"
              showArtwork={showArtwork}
              href={basePath + "/producto/" + product.image + "/"}
            />
          ))}
        </div>
      </section>
      <p className="store-service">
        <Icon name="clock" /> Delivery de 00:00 a 04:00 · Simulación
      </p>
      <a
        className="store-prototype"
        href={basePath + "/design-lab/cliente.html?view=home&lab=1"}
      >
        Abrir simulador HTML
      </a>
    </StoreShell>
  );
}
