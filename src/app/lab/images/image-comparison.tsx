"use client";

import { useState, type CSSProperties } from "react";
import primitives from "../../../../design-system/tokens/primitives.json";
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
  { label: "Campaña", context: "campaign" },
];

const surfaces = [
  { id: "dark", label: "Carbón" },
  { id: "light", label: "Claro" },
  { id: "checker", label: "Cuadrícula alfa" },
] as const;

const ratios = [
  { value: 3 / 4, label: "3:4" },
  { value: 1, label: "1:1" },
  { value: 4 / 3, label: "4:3" },
] as const;

function RangeControl({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="image-lab-range">
      <span>{label}</span>
      <output aria-hidden="true">
        {value}
        {unit}
      </output>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={value + unit}
        min={min}
        max={max}
        value={value}
        onChange={(event) => onChange(event.target.valueAsNumber)}
      />
    </label>
  );
}

export function ImageComparison({ basePath }: { basePath: string }) {
  const [product, setProduct] = useState<ProductImageKey>("heineken");
  const [scale, setScale] = useState(100);
  const [positionX, setPositionX] = useState(0);
  const [positionY, setPositionY] = useState(0);
  const [surface, setSurface] =
    useState<(typeof surfaces)[number]["id"]>("dark");
  const [ratio, setRatio] = useState(3 / 4);
  const [glow, setGlow] = useState(0);
  const [glowColor, setGlowColor] = useState<string>();
  const [gradient, setGradient] = useState(false);
  const [shadow, setShadow] = useState(false);
  const [clip, setClip] = useState(false);
  const artwork = productArtwork[product];

  const composition = {
    "--lab-glow-strength": glow / 100,
    "--lab-glow-color": glowColor ?? "var(--color-accent)",
    "--lab-ratio": ratio,
    "--lab-scale": scale / 100,
    "--lab-x": positionX + "px",
    "--lab-y": positionY + "px",
  } as CSSProperties;

  return (
    <>
      <div className="image-lab-controls">
        <label htmlFor="image-lab-product">
          Producto
          <select
            id="image-lab-product"
            value={product}
            onChange={(event) =>
              setProduct(event.target.value as ProductImageKey)
            }
          >
            {Object.entries(productArtwork)
              .filter(([, entry]) => entry.active)
              .map(([key, entry]) => (
                <option key={key} value={key}>
                  {entry.name}
                </option>
              ))}
          </select>
        </label>

        <div className="image-lab-ranges">
          <RangeControl
            label="Escala"
            value={scale}
            min={75}
            max={150}
            unit="%"
            onChange={setScale}
          />
          <RangeControl
            label="Posición horizontal"
            value={positionX}
            min={-60}
            max={60}
            unit=" px"
            onChange={setPositionX}
          />
          <RangeControl
            label="Posición vertical"
            value={positionY}
            min={-60}
            max={60}
            unit=" px"
            onChange={setPositionY}
          />
          <RangeControl
            label="Halo adicional"
            value={glow}
            min={0}
            max={100}
            unit="%"
            onChange={setGlow}
          />
        </div>

        <div className="image-lab-choices">
          <fieldset>
            <legend>Fondo</legend>
            {surfaces.map(({ id, label }) => (
              <label key={id}>
                <input
                  type="radio"
                  name="image-surface"
                  checked={id === surface}
                  onChange={() => setSurface(id)}
                />
                {label}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Proporción del marco</legend>
            {ratios.map(({ value, label }) => (
              <label key={value}>
                <input
                  type="radio"
                  name="image-ratio"
                  checked={value === ratio}
                  onChange={() => setRatio(value)}
                />
                {label}
              </label>
            ))}
          </fieldset>
        </div>

        <fieldset className="image-lab-effects">
          <legend>Capas de composición</legend>
          <label htmlFor="image-lab-glow">Color de iluminación</label>
          <input
            id="image-lab-glow"
            type="color"
            value={glowColor ?? primitives.palette.lime.$value}
            onChange={(event) => setGlowColor(event.target.value)}
          />
          <label>
            <input
              type="checkbox"
              checked={gradient}
              onChange={(event) => setGradient(event.target.checked)}
            />
            Gradiente
          </label>
          <label>
            <input
              type="checkbox"
              checked={shadow}
              onChange={(event) => setShadow(event.target.checked)}
            />
            Sombra suave
          </label>
          <label>
            <input
              type="checkbox"
              checked={clip}
              onChange={(event) => setClip(event.target.checked)}
            />
            Recortar al marco
          </label>
        </fieldset>
      </div>

      <p role="status">
        {artwork.name} ·{" "}
        {artwork.photo
          ? "Fotografía registrada"
          : "Ilustración SVG provisional"}
      </p>

      <div className="image-lab-grid" style={composition}>
        {contexts.map(({ label, context }) => (
          <figure
            key={context}
            className="image-lab-figure"
            data-context={context}
          >
            <figcaption>{label}</figcaption>
            <div
              className="image-lab-stage"
              data-surface={surface}
              data-gradient={gradient}
            >
              <div className="image-lab-frame" data-clip={clip}>
                <div className="image-lab-art" data-shadow={shadow}>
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
