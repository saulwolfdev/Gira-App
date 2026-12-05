"use client";

import { useState, type CSSProperties } from "react";
import {
  artworkFor,
  type ProductImageId,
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
  "pack",
  "thumbnail",
  "cart",
  "promotional",
] as const;

export type ProductImageContext = (typeof imageContexts)[number];

type ImageStyle = CSSProperties & {
  "--image-fit"?: CSSProperties["objectFit"];
  "--image-position"?: CSSProperties["objectPosition"];
  "--image-ratio"?: CSSProperties["aspectRatio"];
  "--image-align"?: CSSProperties["placeSelf"];
  "--image-overflow"?: CSSProperties["overflow"];
  "--image-scale"?: number;
  "--image-anchor-x"?: string;
  "--image-anchor-y"?: string;
  "--image-glow"?: string;
  "--image-glow-intensity"?: number;
};

type ImageIdentity =
  | { productId: ProductImageId; product?: never }
  | { product: ProductImageKey; productId?: never };

export type ProductImageProps = ImageIdentity & {
  variant?: ProductImageContext;
  context?: ProductImageContext;
  basePath?: string;
  alt?: string;
  objectFit?: CSSProperties["objectFit"];
  fit?: CSSProperties["objectFit"];
  position?: CSSProperties["objectPosition"];
  aspectRatio?: CSSProperties["aspectRatio"];
  ratio?: CSSProperties["aspectRatio"];
  align?: CSSProperties["placeSelf"];
  overflow?: CSSProperties["overflow"];
  scale?: number;
  glow?: boolean | string;
  glowColor?: string;
  glowIntensity?: number;
  shadow?: boolean;
  className?: string;
};

type PhotoProps = {
  photo: ProductPhoto;
  basePath: string;
  variant: ProductImageContext;
  alt: string;
  style: ImageStyle;
  className: string;
  fitted: boolean;
  shadow: boolean;
};

function Photo({
  photo,
  basePath,
  variant,
  alt,
  style,
  className,
  fitted,
  shadow,
}: PhotoProps) {
  const [useOriginal, setUseOriginal] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">(
    "loading",
  );
  const original = useOriginal || !photo.optimizedSrc;
  const src = basePath + "/" + (original ? photo.src : photo.optimizedSrc);

  function handleError() {
    if (original) {
      setStatus("unavailable");
    } else {
      setUseOriginal(true);
      setStatus("loading");
    }
  }

  return (
    <span
      className={className}
      data-context={variant}
      data-image-status={status}
      data-fitted={fitted || undefined}
      data-shadow={shadow || undefined}
      data-fade-foot={photo.presentation?.fadeFoot || undefined}
      data-glow={style["--image-glow"] ? true : undefined}
      role={alt ? "img" : undefined}
      aria-label={
        alt
          ? status === "unavailable"
            ? alt + " · imagen no disponible"
            : alt
          : undefined
      }
      aria-hidden={alt ? undefined : true}
      style={style}
    >
      {status !== "unavailable" && (
        // The source is an approved asset served by the static export.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={src}
          ref={(node) => {
            if (!node?.complete) return;
            if (node.naturalWidth) setStatus("ready");
            else handleError();
          }}
          src={src}
          alt=""
          width={photo.width}
          height={photo.height}
          loading={variant === "hero" ? "eager" : "lazy"}
          fetchPriority={variant === "hero" ? "high" : undefined}
          decoding="async"
          onLoad={() => setStatus("ready")}
          onError={handleError}
        />
      )}
    </span>
  );
}

function sourceAnchor(position?: CSSProperties["objectPosition"]) {
  return String(position ?? "").match(
    /^(-?\d+(?:\.\d+)?%)\s+(-?\d+(?:\.\d+)?%)$/,
  );
}

export function ProductImage({
  productId,
  product,
  variant,
  context,
  basePath = "",
  alt,
  objectFit,
  fit,
  position,
  aspectRatio,
  ratio,
  align,
  overflow,
  scale,
  glow,
  glowColor,
  glowIntensity = 0.25,
  shadow = false,
  className,
}: ProductImageProps) {
  const artwork = artworkFor(productId ?? product);
  if (!artwork) return null;

  const resolvedVariant = variant ?? context ?? "card";
  const imageFit = objectFit ?? fit;
  const registeredPresentation = artwork.photo?.presentation;
  const anchor = sourceAnchor(position ?? registeredPresentation?.position);

  const classes = ["bottle", "product-image", className]
    .filter(Boolean)
    .join(" ");
  const style: ImageStyle = {
    "--image-fit": imageFit,
    "--image-position": position ?? registeredPresentation?.position,
    "--image-ratio": aspectRatio ?? ratio,
    "--image-align": align,
    "--image-overflow": overflow,
    "--image-scale": scale ?? registeredPresentation?.scale,
    "--image-anchor-x": anchor?.[1] ?? "50%",
    "--image-anchor-y": anchor?.[2] ?? "50%",
    "--image-glow":
      glowColor ??
      (typeof glow === "string"
        ? glow
        : glow
          ? (registeredPresentation?.glow ?? "var(--color-accent)")
          : undefined),
    "--image-glow-intensity":
      glow || glowColor ? Math.min(1, Math.max(0, glowIntensity)) : undefined,
  };

  if (!artwork.photo) {
    const placeholderLabel =
      alt === "" ? "" : "Ilustración provisional de " + artwork.name;
    return (
      <span
        className={classes}
        data-context={resolvedVariant}
        data-image-status="fallback"
        data-glow={glow ? true : undefined}
        style={style}
      >
        <Bottle
          name={artwork.name}
          {...artwork.placeholder}
          alt={placeholderLabel}
        />
      </span>
    );
  }

  return (
    <Photo
      key={basePath + artwork.photo.src}
      photo={artwork.photo}
      basePath={basePath}
      variant={resolvedVariant}
      alt={alt ?? artwork.photo.alt}
      style={style}
      className={classes}
      fitted={imageFit !== undefined || (position !== undefined && !anchor)}
      shadow={shadow}
    />
  );
}
