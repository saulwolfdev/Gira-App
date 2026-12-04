import { cp, copyFile, mkdir } from "node:fs/promises";

export async function copyBrandSurfaces(target) {
  await mkdir(target + "/design-system", { recursive: true });
  await Promise.all([
    cp("studio", target + "/studio", { recursive: true }),
    ...["index.html", "tokens.json", "HANDOFF.md"].map((name) =>
      copyFile("design-system/" + name, target + "/design-system/" + name),
    ),
    cp("design-system/templates", target + "/design-system/templates", {
      recursive: true,
    }),
  ]);
}
