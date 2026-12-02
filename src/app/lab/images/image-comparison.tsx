"use client";

import { useState } from "react";
import {
  ProductImage,
  type ProductImageContext,
} from "../../../components/ui/product-image";
import {
  productArtwork,
  type ProductImageKey,
} from "../../../features/products/product-artwork";
import "./image-lab.css";

const contexts: { label: string; context: ProductImageContext }[] = [
  { label: "Recurso aislado", context: "isolated" },
  { label: "Hero", context: "hero" },
  { label: "Product Card", context: "card" },
  { label: "Combo", context: "combo" },
  { label: "Detalle", context: "detail" },
  { label: "Brand Studio", context: "campaign" },
];

export function ImageComparison({ basePath }: { basePath: string }) {
  const [product, setProduct] = useState<ProductImageKey>("heineken");
  const [scale, setScale] = useState(100);
  const [position, setPosition] = useState(0);
  const [light, setLight] = useState(false);
  const [clip, setClip] = useState(false);
  const artwork = productArtwork[product];

  return (
    <>
      <div className="image-lab-controls">
        <label>
          Producto
          <select
            value={product}
            onChange={(event) =>
              setProduct(event.target.value as ProductImageKey)
            }
          >
            {Object.entries(productArtwork).map(([key, entry]) => (
              <option key={key} value={key}>
                {entry.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Escala <output>{scale}%</output>
          <input
            type="range"
            min="75"
            max="150"
            value={scale}
            onChange={(event) => setScale(event.target.valueAsNumber)}
          />
        </label>
        <label>
          Desplazamiento vertical <output>{position} px</output>
          <input
            type="range"
            min="-35"
            max="35"
            value={position}
            onChange={(event) => setPosition(event.target.valueAsNumber)}
          />
        </label>
        <label>
          <input
            type="checkbox"
            checked={light}
            onChange={(event) => setLight(event.target.checked)}
          />{" "}
          Fondo claro
        </label>
        <label>
          <input
            type="checkbox"
            checked={clip}
            onChange={(event) => setClip(event.target.checked)}
          />{" "}
          Recortar al marco
        </label>
      </div>
      <p role="status">
        {artwork.name} ·{" "}
        {artwork.photo
          ? "Fotografía registrada"
          : "Ilustración SVG provisional"}
      </p>
      <div className="image-lab-grid">
        {contexts.map(({ label, context }) => (
          <figure
            key={context}
            className="image-lab-figure"
            data-context={context}
          >
            <figcaption>{label}</figcaption>
            <div className="image-lab-stage" data-light={light}>
              <div className="image-lab-frame" data-clip={clip}>
                <div
                  className="image-lab-art"
                  style={{
                    transform:
                      "translateY(" +
                      position +
                      "px) scale(" +
                      scale / 100 +
                      ")",
                  }}
                >
                  {context === "combo" && (
                    <div className="image-lab-combo-back">
                      <ProductImage
                        product={product}
                        context={context}
                        basePath={basePath}
                        alt=""
                      />
                    </div>
                  )}
                  <ProductImage
                    product={product}
                    context={context}
                    basePath={basePath}
                    alt={
                      artwork.photo?.alt ??
                      "Ilustración provisional de " + artwork.name
                    }
                  />
                </div>
              </div>
            </div>
          </figure>
        ))}
      </div>
    </>
  );
}
