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
  for (const layer of layers) {
    const previous = tokens.size;
    collect(
      JSON.parse(await readFile(directory + "/" + layer + ".json", "utf8")),
      [],
      tokens,
    );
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
    writeFile("src/styles/tokens.generated.css", css),
    writeFile("src/styles/prototype.generated.css", banner + prototype),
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
