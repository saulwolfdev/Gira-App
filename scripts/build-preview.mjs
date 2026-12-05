import {
  readFile,
  cp,
  copyFile,
  lstat,
  mkdir,
  realpath,
  rm,
  writeFile,
} from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { copyBrandSurfaces } from "./brand-surfaces.mjs";
import {
  ecosystemRedirects,
  ecosystemPrefixRedirects,
} from "./ecosystem-routes.mjs";

const require = createRequire(import.meta.url);
const ecosystem = process.argv.includes("--ecosystem");
await import("./prepare.mjs");
const result = spawnSync(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "build", "--webpack"],
  {
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_BASE_PATH: ecosystem ? "" : "/react",
      NEXT_PUBLIC_GIRA_ECOSYSTEM: ecosystem ? "1" : "",
    },
  },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

if (ecosystem) {
  const output = resolve(await realpath("."), "ecosystem");
  const previous = await lstat(output).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return null;
  });
  if (previous) {
    if (!previous.isDirectory() || (await realpath(output)) !== output) {
      throw new Error(
        "La salida ecosystem debe ser un directorio real dentro del proyecto.",
      );
    }
    await rm(output, { recursive: true });
  }
  await cp("out", output, { recursive: true });
  await copyBrandSurfaces(output);
  await Promise.all(
    ["admin.html", "app.js"].map((name) =>
      copyFile(name, resolve(output, name)),
    ),
  );
  await copyFile("public/design-lab/styles.css", resolve(output, "styles.css"));
  const rules = Object.entries(ecosystemRedirects).map(
    ([source, target]) => source + " " + target + " 302!",
  );
  await writeFile(
    resolve(output, "_redirects"),
    rules
      .concat(
        Object.entries(ecosystemPrefixRedirects).map(
          ([source, target]) => source + "* " + target + ":splat 302!",
        ),
      )
      .join("\n") + "\n",
  );

  try {
    const storybook = spawnSync(
      process.execPath,
      [
        require
          .resolve("storybook/package.json")
          .replace(/package\.json$/, "dist/bin/dispatcher.js"),
        "build",
      ],
      { stdio: "inherit" },
    );
    if (storybook.status !== 0)
      throw storybook.error ?? new Error("Build de Storybook interrumpido");
    await cp("storybook-static", resolve(output, "storybook"), {
      recursive: true,
    });
    const index = resolve(output, "storybook/index.html");
    await writeFile(index, (await readFile(index, "utf8")).replace("</head>", '<script src="../workspace-navigation.js" defer></script></head>'));
  } catch (error) {
    console.warn(
      "Storybook quedó fuera de esta exportación. La aplicación está lista en ecosystem/.",
      error.message,
    );
  }
} else {
  await mkdir("preview", { recursive: true });
  await cp("out", "preview/react", { recursive: true });
  await Promise.all(
    ["index.html", "admin.html", "app.js", "styles.css", "favicon.ico"].map(
      (file) => copyFile(file, "preview/" + file),
    ),
  );
  await copyBrandSurfaces("preview");
  for (const name of ["workspace-navigation.js", "workspace-navigation.css"]) {
    await copyFile("public/" + name, "preview/" + name);
  }
  await cp("public/assets", "preview/assets", { recursive: true });
}
