import { HomeHero } from "../../components/composite/home-hero";
import { ProductCard } from "../../components/composite/product-card";
import { ActionLink } from "../../components/ui/action-link";
import { HomeNavigation } from "./home-navigation";
import { featuredProducts } from "./products";

export function Home({ basePath }: { basePath: string }) {
  const clientUrl = basePath + "/design-lab/cliente.html";

  return (
    <>
      <HomeNavigation basePath={basePath}>
        <main>
          <div className="row">
            <span className="tag">Delivery nocturno</span>
            <span className="status">● Demo · 00–04</span>
          </div>
          <HomeHero product={featuredProducts[0]} basePath={basePath} />
          <ActionLink href={clientUrl + "?view=catalog"}>
            Explorar combos
          </ActionLink>
          <h2>Los más elegidos</h2>
          <div className="tiles">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                basePath={basePath}
                href={clientUrl + "?view=product&product=" + product.id}
              />
            ))}
          </div>
        </main>
      </HomeNavigation>
    </>
  );
}
