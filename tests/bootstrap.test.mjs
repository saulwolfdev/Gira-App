import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createContext, runInContext } from "node:vm";
import { test } from "node:test";
import { generateTokens, resolveToken } from "../scripts/generate-tokens.mjs";

test("los espacios, el color y la tipografía del prototipo llegan a los estilos compartidos", async () => {
  await generateTokens();
  const [react, shared, prototype, studio, canonical, legacy] =
    await Promise.all(
      [
        "src/styles/tokens.generated.css",
        "public/tokens.generated.css",
        "src/styles/prototype.generated.css",
        "studio/foundations.generated.css",
        "public/tokens.generated.json",
        "design-system/tokens.json",
      ].map((file) => readFile(file, "utf8")),
    );
  assert.equal(react, shared);
  assert.match(react, /--color-accent: #[a-f0-9]+;/i);
  assert.match(react, /--font-body: .+;/);
  assert.match(
    prototype,
    /padding:var\(--space-hero-block\) var\(--space-hero-inline\)/,
  );
  assert.match(
    prototype,
    /radial-gradient\(ellipse at 95% 45%,var\(--color-hero-glow\)/,
  );
  assert.match(studio, /--accent: var\(--color-accent\);/);
  assert.match(studio, /--font-body: var\(--font-studio-body\);/);
  const exported = JSON.parse(canonical);
  const historical = JSON.parse(legacy);
  assert.equal(
    historical.brand.name,
    exported.semantic.identity["commercial-name"].$value,
  );
  assert.equal(
    historical.color.primary,
    exported.primitives.palette.lime.$value,
  );
  for (const [name, format] of Object.entries(exported.semantic.format)) {
    assert.deepEqual(historical.formats[name], [
      format.width.$value,
      format.height.$value,
    ]);
  }
});

test("el generador rechaza referencias circulares, ausentes y de otro tipo", () => {
  const tokens = new Map([
    ["a", { $type: "color", $value: "{b}" }],
    ["b", { $type: "color", $value: "{a}" }],
    ["c", { $type: "color", $value: "{d}" }],
    ["d", { $type: "number", $value: 1 }],
  ]);
  assert.throws(() => resolveToken("a", tokens), /circular/);
  assert.throws(() => resolveToken("missing", tokens), /inexistente/);
  assert.throws(() => resolveToken("c", tokens), /incompatible/);
});

function storage() {
  const values = new Map();
  return {
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => values.set(key, value),
  };
}

async function openPrototype(mode, search, sessionStorage = storage()) {
  const app = { innerHTML: "", addEventListener() {} };
  const context = createContext({
    document: {
      documentElement: { dataset: { mode } },
      querySelector: () => app,
      addEventListener() {},
    },
    window: { location: { search }, addEventListener() {}, scrollTo() {} },
    localStorage: storage(),
    sessionStorage,
    URLSearchParams,
  });
  for (const file of ["app.js", "scripts/legacy-entry.js"]) {
    runInContext(await readFile(file, "utf8"), context);
  }
  return app.innerHTML;
}

test("los enlaces React abren el catálogo, el producto y el laboratorio del mock", async () => {
  assert.match(
    await openPrototype("client", "?view=catalog"),
    /data-a="product:0"/,
  );
  assert.match(
    await openPrototype("client", "?view=product&product=1"),
    /<h1>Brahma<br>/,
  );
  assert.match(await openPrototype("client", "?view=home&lab=1"), /id="jump"/);
  assert.match(
    await openPrototype("client", "?view=product&product=99"),
    /Que la noche/,
  );
});

test("la entrada del cliente conserva el carrito y no cambia la vista de administración", async () => {
  const session = storage();
  const cart = [{ i: 0, q: 3, count: 2, envases: 0 }];
  session.setItem("gira-client-v7", JSON.stringify({ cart }));
  assert.match(
    await openPrototype("client", "?view=cart", session),
    /Heineken/,
  );
  assert.deepEqual(JSON.parse(session.getItem("gira-client-v7")).cart, cart);
  assert.match(
    await openPrototype("admin", "?view=cart", session),
    /ADMINISTRACIÓN/,
  );
});
