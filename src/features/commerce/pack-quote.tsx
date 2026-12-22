"use client";

import { useState } from "react";
import { formatPrice, packPrice, type PackSize, type Product } from "./catalog";
import { PackSelector } from "./commerce-ui";
import "./pack-quote.css";

export interface PackQuoteProps {
  product: Product;
  available: number;
  basePath: string;
  initialSize?: PackSize;
  variant?: "compact" | "visual";
}

export function PackQuote(props: PackQuoteProps) {
  return <Quote key={props.product.slug} {...props} />;
}

function Quote({
  product, available, basePath, initialSize = 3, variant = "compact",
}: PackQuoteProps) {
  const [size, select] = useState<PackSize>(initialSize);
  const stock = Number.isSafeInteger(available) && available >= 0 ? available : 0;
  const valid = size <= stock;
  return (
    <section className="pack-quote" aria-label={product.name}>
      <strong>{product.name}</strong>
      <PackSelector {...{ product, basePath, variant, select }} value={valid ? size : null} available={stock} />
      <div role="status" aria-atomic="true">
        {valid ? (
          <>Subtotal · {size} unidades <b>{formatPrice(packPrice(product, size))}</b></>
        ) : stock < 3 ? (
          "Sin stock para armar un pack"
        ) : (
          "Pack sin stock. Elegí otro tamaño."
        )}
      </div>
    </section>
  );
}
