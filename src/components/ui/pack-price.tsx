import { formatPrice } from "../../features/commerce/catalog";

export function PackPrice({ amount }: { amount: number }) {
  return <small>{formatPrice(amount)}</small>;
}
