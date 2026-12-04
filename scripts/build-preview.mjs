import { cp, copyFile, mkdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
await import("./prepare.mjs");
const result = spawnSync(
  process.execPath,
  [require.resolve("next/dist/bin/next"), "build", "--webpack"],
  {
    stdio: "inherit",
    env: { ...process.env, NEXT_PUBLIC_BASE_PATH: "/react" },
  },
);
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

await mkdir("preview", { recursive: true });
await cp("out", "preview/react", { recursive: true });
await Promise.all(
  ["index.html", "admin.html", "app.js", "styles.css", "favicon.ico"].map(
    (file) => copyFile(file, "preview/" + file),
  ),
);
await cp("studio", "preview/studio", { recursive: true });
await mkdir("preview/design-system", { recursive: true });
await Promise.all(
  ["index.html", "tokens.json", "HANDOFF.md"].map((name) =>
    copyFile("design-system/" + name, "preview/design-system/" + name),
  ),
);
