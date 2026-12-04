import { withLegacyProductImages } from "./legacy-product-images.mjs";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { copyBrandSurfaces } from "./brand-surfaces.mjs";
import { generateTokens } from "./generate-tokens.mjs";

await generateTokens();
const directory = "public/design-lab";
await mkdir(directory, { recursive: true });
const [source, entry, registry] = await Promise.all([
  readFile("app.js", "utf8"),
  readFile("scripts/legacy-entry.js", "utf8"),
  readFile("public/assets/product-images.json", "utf8").then(JSON.parse),
]);
await Promise.all([
  copyFile("favicon.ico", "public/favicon.ico"),
  copyFile("index.html", directory + "/cliente.html"),
  copyFile("admin.html", directory + "/admin.html"),
  Promise.all([
    readFile("public/tokens.generated.css", "utf8"),
    readFile("src/styles/prototype.generated.css", "utf8"),
    readFile("src/styles/legacy-product-images.css", "utf8"),
  ]).then((styles) => writeFile(directory + "/styles.css", styles.join("\n"))),
  copyBrandSurfaces("public"),
  writeFile(
    directory + "/app.js",
    withLegacyProductImages(source, registry)
      .replace('href="index.html"', 'href="cliente.html"')
      .replace(
        "Configuración de la simulación</p>",
        'Configuración de la simulación</p><a class="link" href="index.html">Índice Design Lab</a>',
      ) +
      "\n" +
      entry,
  ),
]);
