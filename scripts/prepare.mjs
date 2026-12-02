import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { generateTokens } from "./generate-tokens.mjs";

await generateTokens();
const directory = "public/design-lab";
await mkdir(directory, { recursive: true });
const [source, entry] = await Promise.all([
  readFile("app.js", "utf8"),
  readFile("scripts/legacy-entry.js", "utf8"),
]);
await Promise.all([
  copyFile("favicon.ico", "public/favicon.ico"),
  copyFile("index.html", directory + "/cliente.html"),
  copyFile("admin.html", directory + "/admin.html"),
  copyFile("styles.css", directory + "/styles.css"),
  writeFile(
    directory + "/app.js",
    source
      .replace('href="index.html"', 'href="cliente.html"')
      .replace(
        "Configuración de la simulación</p>",
        'Configuración de la simulación</p><a class="link" href="index.html">Índice Design Lab</a>',
      ) +
      "\n" +
      entry,
  ),
]);
