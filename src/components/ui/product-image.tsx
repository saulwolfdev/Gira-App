"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import {
  productArtwork,
  type ProductImageKey,
  type ProductPhoto,
} from "../../features/products/product-artwork";
import { Bottle } from "./bottle";
import "../../styles/product-image.css";

export const imageContexts = [
  "isolated",
  "hero",
  "card",
  "combo",
  "detail",
  "campaign",
] as const;

export type ProductImageContext = (typeof imageContexts)[number];

type ImageStyle = CSSProperties & {
  "--image-fit"?: CSSProperties["objectFit"];
  "--image-position"?: CSSProperties["objectPosition"];
  "--image-ratio"?: CSSProperties["aspectRatio"];
  "--image-align"?: CSSProperties["placeSelf"];
  "--image-overflow"?: CSSProperties["overflow"];
  "--image-scale"?: number;
};

export interface ProductImageProps {
  product: ProductImageKey;
  context: ProductImageContext;
  basePath?: string;
  alt?: string;
  fit?: CSSProperties["objectFit"];
  position?: CSSProperties["objectPosition"];
  ratio?: CSSProperties["aspectRatio"];
  align?: CSSProperties["placeSelf"];
  overflow?: CSSProperties["overflow"];
  scale?: number;
}

type PhotoProps = {
  photo: ProductPhoto;
  src: string;
  context: ProductImageContext;
  alt: string;
  style: ImageStyle;
  placeholder: ReactNode;
  placeholderLabel: string;
};

function Photo({
  photo,
  src,
  context,
  alt,
  style,
  placeholder,
  placeholderLabel,
}: PhotoProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">(
    "loading",
  );

  return (
    <span
      className="bottle product-image"
      data-context={context}
      data-image-status={status}
      role={alt ? "img" : undefined}
      aria-label={
        alt ? (status === "ready" ? alt : placeholderLabel) : undefined
      }
      aria-hidden={alt ? undefined : true}
      style={style}
    >
      {status !== "ready" && placeholder}
      {status !== "fallback" && (
        // The source is an approved, pre-optimized asset served by the static export.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={(node) => {
            if (node?.complete)
              setStatus(node.naturalWidth ? "ready" : "fallback");
          }}
          src={src}
          alt=""
          width={photo.width}
          height={photo.height}
          loading={context === "hero" ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("fallback")}
        />
      )}
    </span>
  );
}

export function ProductImage({
  product,
  context,
  basePath = "",
  alt,
  fit,
  position,
  ratio,
  align,
  overflow,
  scale,
}: ProductImageProps) {
  const artwork = productArtwork[product];
  const placeholderLabel = "Ilustración provisional de " + artwork.name;

  if (!artwork.photo) {
    return (
      <Bottle
        name={artwork.name}
        {...artwork.placeholder}
        alt={alt === "" ? "" : placeholderLabel}
      />
    );
  }

  const src = basePath + "/" + artwork.photo.src;
  return (
    <Photo
      key={src}
      photo={artwork.photo}
      src={src}
      context={context}
      alt={alt ?? artwork.photo.alt}
      style={{
        "--image-fit": fit,
        "--image-position": position,
        "--image-ratio": ratio,
        "--image-align": align,
        "--image-overflow": overflow,
        "--image-scale": scale,
      }}
      placeholderLabel={placeholderLabel}
      placeholder={<Bottle name={artwork.name} {...artwork.placeholder} />}
    />
  );
}
