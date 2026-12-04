import { Catalog } from "../../features/commerce/commerce-ui";
import { StoreShell } from "../../features/home/store-shell";

export default function ProductCatalogPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <StoreShell basePath={basePath} active="products" title="Productos">
      <Catalog basePath={basePath} />
    </StoreShell>
  );
}
