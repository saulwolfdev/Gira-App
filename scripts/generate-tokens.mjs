import { watch } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const directory = "design-system/tokens";
const layers = ["primitives", "semantic", "components"];
const aliasPattern = /^\{([^{}]+)\}$/;

function collect(group, prefix, tokens) {
  for (const [name, value] of Object.entries(group)) {
    if (
      !/^[a-z][a-z\d-]*$/i.test(name) &&
      !(prefix.length && /^\d+$/.test(name))
    )
      throw new Error("Nombre de token inválido: " + name);
    const path = [...prefix, name];
    if (Object.hasOwn(value, "$value")) {
      const key = path.join(".");
      if (tokens.has(key)) throw new Error("Token duplicado: " + key);
      tokens.set(key, value);
    } else {
      collect(value, path, tokens);
    }
  }
}

function formatEffect(value, colorReference) {
  return value.replaceAll(/\{([^{}]+)\}/g, (_, key) => colorReference(key));
}

export function resolveToken(key, tokens, trail = []) {
  if (trail.includes(key))
    throw new Error("Referencia circular: " + [...trail, key].join(" → "));
  const token = tokens.get(key);
  if (!token) throw new Error("Referencia inexistente: " + key);
  const alias =
    typeof token.$value === "string" && token.$value.match(aliasPattern);
  if (alias) {
    const target = tokens.get(alias[1]);
    if (target && target.$type !== token.$type)
      throw new Error("Tipo incompatible: " + key);
    return resolveToken(alias[1], tokens, [...trail, key]);
  }

  const value = token.$value;
  switch (token.$type) {
    case "string":
      if (typeof value === "string" && value.trim() && !/[\r\n]/.test(value))
        return JSON.stringify(value);
      break;
    case "color":
      if (
        typeof value === "string" &&
        /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)
      )
        return value;
      break;
    case "dimension":
      if (
        value &&
        Number.isFinite(value.value) &&
        ["px", "rem"].includes(value.unit)
      )
        return value.value + value.unit;
      break;
    case "duration":
      if (
        value &&
        Number.isFinite(value.value) &&
        value.value >= 0 &&
        value.unit === "ms"
      )
        return value.value + value.unit;
      break;
    case "fontFamily":
      if (
        Array.isArray(value) &&
        value.length &&
        value.every((family) => /^[\w -]+$/.test(family))
      ) {
        return value
          .map((family) =>
            family.includes(" ") ? JSON.stringify(family) : family,
          )
          .join(", ");
      }
      break;
    case "fontWeight":
      if (Number.isInteger(value) && value >= 1 && value <= 1000)
        return String(value);
      break;
    case "number":
      if (Number.isFinite(value)) return String(value);
      break;
    case "cubicBezier":
      if (
        Array.isArray(value) &&
        value.length === 4 &&
        value.every(Number.isFinite) &&
        [value[0], value[2]].every((part) => part >= 0 && part <= 1)
      )
        return "cubic-bezier(" + value.join(", ") + ")";
      break;
    case "gradient":
    case "shadow":
      if (typeof value === "string" && !/[;\r\n]/.test(value)) {
        const effect = formatEffect(value, (name) => {
          if (tokens.get(name)?.$type !== "color")
            throw new Error("El efecto " + key + " requiere un color: " + name);
          return resolveToken(name, tokens, [...trail, key]);
        });
        const valid =
          token.$type === "gradient"
            ? /^(?:linear|radial)-gradient\(.+\)$/.test(effect)
            : /^-?\d/.test(effect);
        if (valid && !/[{}]/.test(effect)) return effect;
      }
      break;
  }
  throw new Error("Valor inválido para " + key + " (" + token.$type + ")");
}

// The historical Studio and gallery keep their public variable names.
const studioAliases = {
  bg: "color.studio-background",
  surface: "color.studio-surface",
  canvas: "color.surface",
  accent: "color.accent",
  text: "color.text",
  muted: "color.muted",
  border: "color.tile-border",
  "font-display": "font.studio-display",
  "font-body": "font.studio-body",
  "primary-foreground": "color.on-accent",
  destructive: "color.error",
  success: "color.success",
  warning: "color.warning",
  information: "color.information",
  radius: "radius.20",
  "radius-sm": "radius.8",
  "radius-md": "size.px13",
  "radius-lg": "radius.20",
  "radius-xl": "radius.24",
  "radius-pill": "radius.full",
  "height-sm": "size.px36",
  "height-md": "size.control",
  "height-lg": "size.px50",
  "gradient-panel": "gradient.studio-panel",
  "gradient-hero": "gradient.studio-hero",
  "gradient-overlay": "gradient.studio-overlay",
  "shadow-product": "shadow.studio-product",
  "shadow-overlay": "shadow.studio-overlay",
  "duration-fast": "motion.studio-fast",
  "duration-normal": "motion.studio-normal",
  ease: "motion.studio-ease",
  "text-xs": "type.caption",
  "text-sm": "size.px13",
  "text-base": "type.body",
  "text-lg": "type.h3",
  "text-xl": "type.h2",
  "text-2xl": "type.h1",
  "text-display": "type.display-xl",
  "leading-tight": "type.studio-tight",
  "leading-body": "font.body-line",
};

const studioFormats = ["feed", "story", "square", "banner", "cover"];
const studioSpacing = [2, 4, 6, 8, 12, 16, 24, 32, 48, 64];

function projectStudio(tokens, css, publicKeys, cssName) {
  const resolve = (key) => resolveToken(key, tokens);
  const compatible = (key) => resolve(studioAliases[key]);
  const reference = (key) =>
    publicKeys.includes(key) ? "var(" + cssName(key) + ")" : resolve(key);
  const aliases = Object.fromEntries(
    Object.entries(studioAliases).map(([name, key]) => [name, reference(key)]),
  );
  for (const size of studioSpacing)
    aliases["s" + size] = reference("space." + size);
  for (const format of studioFormats) {
    aliases["ratio-" + format] =
      reference("format." + format + ".width") +
      " / " +
      reference("format." + format + ".height");
  }
  Object.assign(aliases, {
    font: "var(--font-body)",
    background: "var(--bg)",
    foreground: "var(--text)",
    primary: "var(--accent)",
    secondary: "var(--surface)",
    "secondary-foreground": "var(--text)",
    "muted-foreground": "var(--muted)",
    ring: "var(--accent)",
  });

  const formatSize = (format, side) =>
    Number(resolve("format." + format + "." + side));
  const numbers = (names) => names.map((name) => parseFloat(compatible(name)));
  const firstFamily = (name) =>
    compatible(name).split(",")[0].replaceAll('"', "");
  const legacy = {
    version: "2.0",
    generatedFrom: "design-system/tokens",
    brand: {
      name: JSON.parse(resolve("identity.commercial-name")),
      tagline: JSON.parse(resolve("identity.tagline")),
      alternateName: JSON.parse(resolve("identity.concept-name")),
    },
    color: Object.fromEntries(
      Object.entries({
        background: "bg",
        canvas: "canvas",
        surface: "surface",
        foreground: "text",
        primary: "accent",
        primaryForeground: "primary-foreground",
        muted: "muted",
        border: "border",
        destructive: "destructive",
        warning: "warning",
        success: "success",
        information: "information",
      }).map(([name, alias]) => [name, compatible(alias)]),
    ),
    font: {
      display: firstFamily("font-display"),
      body: firstFamily("font-body"),
      weights: [400, 500, 700, 900].map((weight) =>
        Number(resolve("type.weight" + weight)),
      ),
    },
    spacing: studioSpacing.map((size) => parseFloat(resolve("space." + size))),
    radius: numbers([
      "radius-sm",
      "radius-md",
      "radius-lg",
      "radius-xl",
      "radius-pill",
    ]),
    controlHeight: numbers(["height-sm", "height-md", "height-lg"]),
    typeScale: numbers([
      "text-xs",
      "text-sm",
      "text-base",
      "text-lg",
      "text-xl",
      "text-2xl",
      "text-display",
    ]),
    lineHeight: {
      tight: Number(compatible("leading-tight")),
      body: Number(compatible("leading-body")),
    },
    gradient: Object.fromEntries(
      ["panel", "hero", "overlay"].map((name) => [
        name,
        compatible("gradient-" + name),
      ]),
    ),
    formats: Object.fromEntries(
      studioFormats.map((name) => [
        name,
        [formatSize(name, "width"), formatSize(name, "height")],
      ]),
    ),
    motion: {
      fast: parseFloat(compatible("duration-fast")),
      normal: parseFloat(compatible("duration-normal")),
    },
  };
  return {
    css:
      css +
      ":root {\n" +
      Object.entries(aliases)
        .map(([name, value]) => "  --" + name + ": " + value + ";")
        .join("\n") +
      "\n}\n",
    legacy,
  };
}

function tokenizePrototype(source, palette) {
  // Stable legacy selectors are used as the visual reference; the original file is retained for the mock.
  const variables = [
    ["15px system-ui,sans-serif", "var(--font-body-size) var(--font-body)"],
    ["font-weight:950", "font-weight:var(--font-logo-weight)"],
    ["p{line-height:1.5", "p{line-height:var(--font-body-line)"],
    ["480px", "var(--layout-viewport)"],
    [
      "main{padding:12px 20px",
      "main{padding:var(--space-gap) var(--space-gutter)",
    ],
    [
      "main{padding-inline:12px}",
      "main{padding-inline:var(--space-gutter-compact)}",
    ],
    [".hero{min-height:320px", ".hero{min-height:var(--hero-min-height)"],
    [
      "border-radius:24px;padding:22px 16px",
      "border-radius:var(--radius-hero);padding:var(--space-hero-block) var(--space-hero-inline)",
    ],
    [".hero h1{font-size:36px", ".hero h1{font-size:var(--hero-headline-size)"],
    [
      "height:275px;width:135px",
      "height:var(--hero-bottle-height);width:var(--hero-bottle-width)",
    ],
    [".art{height:150px", ".art{height:var(--tile-art-height)"],
    ["border-radius:22px", "border-radius:var(--radius-tile)"],
    [
      "padding:12px;text-align:left",
      "padding:var(--space-tile-padding);text-align:left",
    ],
    [
      "border-radius:28px;padding:15px",
      "border-radius:var(--radius-action);padding:15px",
    ],
  ];
  for (const [original, replacement] of variables) {
    if (!source.includes(original))
      throw new Error("Revisá el contrato con styles.css: " + original);
    source = source.replaceAll(original, replacement);
  }
  return source.replace(
    /#[\da-f]{3,8}(?![\w-])/gi,
    (color) => palette.get(color.toLowerCase()) ?? color,
  );
}

export async function generateTokens() {
  const tokens = new Map();
  const publicKeys = [];
  const sourceLayers = {};
  for (const layer of layers) {
    const previous = tokens.size;
    const source = JSON.parse(
      await readFile(directory + "/" + layer + ".json", "utf8"),
    );
    sourceLayers[layer] = source;
    collect(source, [], tokens);
    if (layer !== "primitives")
      publicKeys.push(...[...tokens.keys()].slice(previous));
  }
  for (const key of tokens.keys()) resolveToken(key, tokens);

  const banner =
    "/* Generado por scripts/generate-tokens.mjs. Editar los JSON. */\n";
  const cssName = (key) => "--" + key.replaceAll(".", "-");
  const names = new Set();
  const declarations = publicKeys.map((key) => {
    const name = cssName(key);
    if (names.has(name)) throw new Error("Nombre CSS duplicado: " + name);
    names.add(name);
    const token = tokens.get(key);
    const alias = String(token.$value).match(aliasPattern);
    const cssReference = (reference) =>
      publicKeys.includes(reference)
        ? "var(" + cssName(reference) + ")"
        : resolveToken(reference, tokens);
    const value = alias
      ? cssReference(alias[1])
      : ["gradient", "shadow"].includes(token.$type)
        ? formatEffect(token.$value, cssReference)
        : resolveToken(key, tokens);
    return "  " + name + ": " + value + ";";
  });
  const css = banner + ":root {\n" + declarations.join("\n") + "\n}\n";
  const studio = projectStudio(tokens, css, publicKeys, cssName);

  // Match the baseline colors by role so editing a primitive still propagates.
  const baselineColors = {
    "#090c0b": "canvas",
    "#0c0f0e": "surface",
    "#f7f7f5": "text",
    "#a9aeaa": "muted",
    "#caff00": "accent",
    "#101400": "on-accent",
    "#101511": "hero-surface",
    "#6da90055": "hero-glow",
    "#252e26": "hero-border",
    "#171b19": "tile-surface",
    "#303830": "tile-border",
    "#6c961c28": "tile-glow",
    "#b9ff0040": "hero-shadow",
    "#ff9f91": "error",
  };
  const palette = new Map(
    Object.entries(baselineColors).map(([hex, role]) => [
      hex,
      "var(--color-" + role + ")",
    ]),
  );
  const prototype = tokenizePrototype(
    await readFile("styles.css", "utf8"),
    palette,
  );

  await Promise.all(
    ["public", "src/styles"].map((path) => mkdir(path, { recursive: true })),
  );
  await Promise.all([
    writeFile("public/tokens.generated.css", css),
    writeFile(
      "public/tokens.generated.json",
      JSON.stringify(sourceLayers, null, 2) + "\n",
    ),
    writeFile("src/styles/tokens.generated.css", css),
    writeFile("src/styles/prototype.generated.css", banner + prototype),
    writeFile("studio/foundations.generated.css", studio.css),
    writeFile(
      "design-system/tokens.json",
      JSON.stringify(studio.legacy, null, 2) + "\n",
    ),
  ]);
}

export function watchTokens() {
  let pending;
  const schedule = () => {
    clearTimeout(pending);
    pending = setTimeout(() => generateTokens().catch(console.error), 150);
  };
  const watchers = [watch(directory, schedule), watch("styles.css", schedule)];
  return {
    close() {
      clearTimeout(pending);
      for (const watcher of watchers) watcher.close();
    },
  };
}

if (
  process.argv[1] &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await generateTokens();
  if (process.argv.includes("--watch")) watchTokens();
}
