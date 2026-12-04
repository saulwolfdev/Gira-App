import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { createContext, runInContext } from "node:vm";
import ts from "typescript";

function storage() {
  const entries = new Map();
  return {
    getItem: (key) => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value),
  };
}

async function loadCommerce(sessionStorage, localStorage) {
  async function load(file, require) {
    const exports = {};
    const code = await readFile("src/features/commerce/" + file, "utf8");
    const output = ts.transpileModule(code, {
      compilerOptions: {
        module: ts.ModuleKind.CommonJS,
        target: ts.ScriptTarget.ES2022,
      },
    }).outputText;
    runInContext(
      output,
      createContext({
        exports,
        require,
        sessionStorage,
        localStorage,
        window: new EventTarget(),
        Event,
      }),
    );
    return exports;
  }
  const catalog = await load("catalog.ts");
  const cart = await load("cart-state.ts", (id) =>
    id === "./catalog" ? catalog : {},
  );
  return { ...catalog, ...cart };
}

async function openSimulator(sessionStorage, localStorage) {
  const app = { innerHTML: "", addEventListener() {} };
  const context = createContext({
    document: {
      documentElement: { dataset: { mode: "client" } },
      querySelector: () => app,
      addEventListener() {},
    },
    window: {
      location: { search: "?view=cart" },
      addEventListener() {},
      scrollTo() {},
    },
    localStorage,
    sessionStorage,
    URLSearchParams,
  });
  for (const file of ["app.js", "scripts/legacy-entry.js"]) {
    runInContext(await readFile(file, "utf8"), context);
  }
  return { context, html: app.innerHTML };
}

test("el catálogo React coincide con los precios, stock inicial y retornabilidad del simulador V7", async () => {
  const session = storage();
  const shared = storage();
  const { products, packSizes, packPrice } = await loadCommerce(
    session,
    shared,
  );
  const { context } = await openSimulator(session, shared);
  for (const product of products) {
    for (const size of packSizes) {
      const price = runInContext(
        "unit(" + product.id + "," + size + ")",
        context,
      );
      assert.equal(packPrice(product, size), price, product.name + " x" + size);
    }
    assert.equal(
      product.stock,
      runInContext("stockOf(" + product.id + ")", context),
    );
    assert.equal(
      product.exchange,
      runInContext("ret(" + product.id + ")", context),
    );
  }
});

test("el carrito React conserva los datos previos y entrega los packs y envases al HTML", async () => {
  const session = storage();
  const shared = storage();
  const clientKey = "gira-client-v7";
  session.setItem(
    clientKey,
    JSON.stringify({
      form: {
        name: "Ada",
        phone: "1199999999",
        zone: "Olivos",
        address: "Maipú 1500",
      },
      coverageOK: true,
      proof: "comprobante-demo",
    }),
  );
  shared.setItem(
    "gira-shared-v7",
    JSON.stringify({ stock: { 1: 6 }, deposit: 2500, online: true }),
  );

  const { addPack, products, updateCartLine } = await loadCommerce(
    session,
    shared,
  );
  assert.equal(addPack(products[1], 6, 2), "");
  assert.match(addPack(products[1], 3, 0), /stock/);
  assert.match(updateCartLine(0, "add"), /stock/);

  const saved = JSON.parse(session.getItem(clientKey));
  assert.deepEqual(saved.cart, [{ i: 1, q: 6, count: 1, envases: 2 }]);
  assert.equal(saved.form.zone, "Olivos");
  assert.equal(saved.coverageOK, false);
  assert.equal(saved.proof, "");

  const { html } = await openSimulator(session, shared);
  assert.match(html, /Brahma/);
  assert.match(html, /34\.000/);
  assert.match(html, /Envases: 2\/6 · Cargo \$ 10\.000/);
  assert.match(html, /data-a="address"/);
});

test("un local cerrado no modifica el carrito y Corona no cobra retornables", async () => {
  const session = storage();
  const shared = storage();
  const clientKey = "gira-client-v7";
  const commonKey = "gira-shared-v7";
  shared.setItem(commonKey, JSON.stringify({ online: false }));
  const { addPack, products } = await loadCommerce(session, shared);
  assert.match(addPack(products[3], 3, 3), /cerrado/);
  assert.equal(session.getItem(clientKey), null);

  shared.setItem(commonKey, JSON.stringify({ online: true }));
  assert.equal(addPack(products[3], 3, 3), "");
  assert.deepEqual(JSON.parse(session.getItem(clientKey)).cart, [
    { i: 3, q: 3, count: 1, envases: 0 },
  ]);
});
