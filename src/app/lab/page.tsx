import { HomeHero } from "../../components/composite/home-hero";
import { ProductCard } from "../../components/composite/product-card";
import { featuredProducts } from "../../features/home/products";

export default function LabPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main className="lab-page">
      <p>
        <a href={basePath + "/"}>← Inicio</a>
      </p>
      <h1>Design Lab</h1>
      <ul>
        <li>
          <a href={basePath + "/lab/images/"}>Image Lab</a>
        </li>
        <li>
          <a href={basePath + "/design-lab/index.html"}>
            Prototipos HTML y laboratorio UX
          </a>
        </li>
        <li>
          <a href={basePath + "/brand-studio/index.html"}>Brand Studio</a>
        </li>
      </ul>
      <h2>Componentes de la Home</h2>
      <HomeHero product={featuredProducts[0]} basePath={basePath} />
      <div className="tiles mt-3">
        {featuredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            basePath={basePath}
            href={
              basePath +
              "/design-lab/cliente.html?view=product&product=" +
              product.id
            }
          />
        ))}
      </div>
    </main>
  );
}
