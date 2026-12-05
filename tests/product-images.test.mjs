import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { withLegacyProductImages } from "../scripts/legacy-product-images.mjs";

const registry = JSON.parse(
  await readFile("public/assets/product-images.json", "utf8"),
);

test("las fotos vinculadas conservan PNG originales y referencian WebP más livianos", async () => {
  for (const [key, id] of [
    ["brahma", "brahma-chopp"],
    ["heineken", "heineken"],
  ]) {
    const { id: canonicalId, photo, packs } = registry[key];
    assert.equal(canonicalId, id);
    assert.deepEqual(packs, [3, 6, 12]);
    const [original, optimized] = await Promise.all(
      [photo.originalSrc, photo.optimizedSrc].map((file) => readFile("public/" + file)),
    );
    assert.equal(original.toString("ascii", 12, 16), "IHDR");
    assert.equal(original.readUInt32BE(16), photo.width);
    assert.equal(original.readUInt32BE(20), photo.height);
    assert.equal(original[25], 6); // PNG truecolor con canal alfa.
    assert.equal(optimized.toString("ascii", 8, 12), "WEBP");
    assert.ok(optimized.length < original.length);
  }
});

test("la copia histórica selecciona la foto por nombre y conserva el fallback heredado", async () => {
  const original = await readFile("app.js", "utf8");
  const integrated = withLegacyProductImages(original, registry);
  assert.match(integrated, /giraProductPhotos\[P\[i\]\.n\]/);
  assert.match(integrated, /assets\/products\/brahma-chopp\.webp/);
  assert.match(integrated, /assets\/products\/heineken-cutout\.png/);
  assert.match(integrated, /Botella ilustrativa/);
  assert.equal(registry.quilmes.photo, null);
});
