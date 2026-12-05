import { notFound } from "next/navigation";
import { isActiveProduct, products } from "../../../features/commerce/catalog";
import { ProductDetail } from "../../../features/commerce/commerce-ui";
import { StoreShell } from "../../../features/home/store-shell";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((entry) => entry.slug === slug);
  if (!product) notFound();
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  if (!isActiveProduct(product)) {
    return (
      <StoreShell basePath={basePath} active="products" title={product.name}>
        <h1>{product.name}</h1>
        <p>Este producto salió del catálogo.</p>
        <a href={basePath + "/productos/"}>Ver cervezas disponibles</a>
      </StoreShell>
    );
  }

  return (
    <StoreShell basePath={basePath} active="products" title={product.name}>
      <ProductDetail product={product} basePath={basePath} />
    </StoreShell>
  );
}
