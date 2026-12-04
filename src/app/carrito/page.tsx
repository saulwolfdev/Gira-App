import { Cart } from "../../features/commerce/commerce-ui";
import { StoreShell } from "../../features/home/store-shell";

export default function CartPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <StoreShell basePath={basePath} active="cart" title="Carrito">
      <Cart basePath={basePath} />
    </StoreShell>
  );
}
