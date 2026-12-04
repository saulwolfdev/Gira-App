import { Combos } from "../../features/commerce/commerce-ui";
import { StoreShell } from "../../features/home/store-shell";

export default function CombosPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <StoreShell basePath={basePath} active="offers" title="Combos">
      <Combos basePath={basePath} />
    </StoreShell>
  );
}
