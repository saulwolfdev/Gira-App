import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { servePreview } from "../scripts/static-server.mjs";

const server = await servePreview({ port: 0, host: "127.0.0.1" });

const artifacts = "test-results/high-fidelity";
await mkdir(artifacts, { recursive: true });

const origin = "http://127.0.0.1:" + server.address().port;
let browser;

try {
  browser = await chromium.launch({
    channel: process.env.GIRA_BROWSER || "chrome",
  });
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(response.status() + " " + response.url());
  });

  const storefront = [
    "/react/",
    "/react/productos/",
    "/react/combos/",
    "/react/producto/brahma/",
    "/react/carrito/",
  ];
  for (const width of [320, 360, 390, 430, 768, 1280]) {
    await page.setViewportSize({ width, height: 844 });
    for (const path of storefront) {
      assert.equal((await page.goto(origin + path)).status(), 200, path);
      await page.locator(".store-main").waitFor();
      assert.ok(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth === innerWidth &&
            [...document.querySelectorAll(".store-main > *")].every(
              (node) => node.getBoundingClientRect().right <= innerWidth + 1,
            ),
        ),
        path + " desborda a " + width,
      );
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin + "/react/");
  await page.getByRole("heading", { name: "Brahma Chopp" }).waitFor();
  await page.screenshot({
    path: "test-results/high-fidelity/home-despues.png",
    fullPage: true,
  });
  await page.keyboard.press("Tab");
  assert.equal(
    await page
      .locator(":focus")
      .evaluate((node) => getComputedStyle(node).outlineStyle),
    "solid",
  );

  await page.getByRole("link", { name: /Ofertas/ }).click();
  await page.locator(".commerce-combo").nth(2).waitFor({ state: "hidden" });
  assert.equal(await page.locator(".commerce-combo").count(), 2);
  assert.match(await page.locator("main").innerText(), /Brahma x6/);
  await page.goto(origin + "/react/productos/#buscar");
  const search = page.locator("#buscar");
  await search.fill("sin resultados");
  await page.getByText("No encontramos cervezas con ese nombre.").waitFor();
  await search.fill("");
  assert.equal(await page.locator(".commerce-card").count(), 6);
  await page.goto(origin + "/react/producto/miller/");
  assert.equal(
    await page.getByRole("button", { name: "Agregar al carrito" }).isDisabled(),
    true,
  );
  await page.goto(origin + "/react/");

  const location = page.getByRole("button", { name: /Elegí tu zona/ });
  await location.click();
  await page.getByRole("dialog").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert.equal(
    await location.evaluate((node) => document.activeElement === node),
    true,
  );
  await location.click();
  await page.getByLabel("Zona de entrega").selectOption("Villa Ballester");
  await page.getByRole("button", { name: "Guardar zona" }).click();
  await page.getByRole("button", { name: /Villa Ballester/ }).waitFor();

  await page.getByRole("link", { name: "Elegir pack" }).click();
  await page.getByRole("radio", { name: /x6/ }).check();
  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  if (!page.url().includes("/carrito/")) {
    await page.getByRole("link", { name: /Carrito, 1 pack/ }).click();
  }
  await page.getByText("$34.000", { exact: true }).first().waitFor();
  await page
    .getByRole("link", { name: "Continuar al checkout de prueba" })
    .click();
  assert.equal(await page.locator("h1").innerText(), "Mi carrito");
  assert.match(await page.locator("main").innerText(), /Brahma/);
  await page.getByRole("button", { name: "Continuar con el pedido" }).click();
  assert.equal(
    await page.locator('select[data-field="zone"]').inputValue(),
    "Villa Ballester",
  );

  await page.locator("#name").fill("Pedido de prueba");
  await page.locator("#phone").fill("1123456789");
  await page.locator("#address").fill("Av. de prueba 1500");
  await page.locator("#adult").check();
  await page.getByRole("button", { name: "Validar dirección" }).click();
  await page
    .getByRole("button", { name: "Ver resultado de validación" })
    .click();
  await page.getByRole("heading", { name: "¡Llegamos a tu zona!" }).waitFor();
  await page.getByRole("button", { name: "Revisar pedido" }).click();
  await page.getByRole("button", { name: "Elegir medio de pago" }).click();
  await page.getByRole("button", { name: "Continuar", exact: true }).click();
  await page.getByRole("button", { name: "Usar comprobante ficticio" }).click();
  await page.getByRole("button", { name: "Enviar comprobante" }).click();
  await page.getByText("Pago pendiente", { exact: true }).waitFor();
  await page
    .getByRole("button", { name: "Ver confirmación", exact: true })
    .click();
  await page
    .getByText("Comprobante recibido · esperando validación del pago.")
    .waitFor();

  await page.goto(origin + "/react/");
  await page.getByRole("link", { name: "Abrir simulador HTML" }).click();
  await page.locator("#jump").waitFor();

  for (const [path, selector] of [
    ["/", ".hero"],
    ["/admin.html", "main"],
    ["/studio/", "body"],
    ["/design-system/", "body"],
    ["/react/design-lab/admin.html", "main"],
    ["/react/design-lab/index.html", "a"],
    ["/react/lab/", ".hero"],
    ["/react/brand-studio/index.html", "svg"],
  ]) {
    const response = await page.goto(origin + path);
    assert.equal(response.status(), 200, path);
    await page.locator(selector).first().waitFor();
  }

  for (const [brand, title] of [
    ["seguila", "Seguíla"],
    ["pinto", "Pintó"],
    ["gira", "Gira"],
  ]) {
    await page.getByLabel("Marca", { exact: true }).selectOption(brand);
    assert.match(
      await page.locator("#lockup-title").textContent(),
      new RegExp(title),
    );
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      page.getByRole("button", { name: "Descargar marca en SVG" }).click(),
    ]);
    assert.equal(download.suggestedFilename(), brand + "-marca.svg");
  }

  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto(origin + "/react/dev-hub/");
  await page.getByRole("heading", { name: "Developer Hub" }).waitFor();
  await page.getByRole("link", { name: "Design System", exact: true }).click();
  await page.locator("#tokens").waitFor();
  await page.getByText("Quickstart", { exact: true }).waitFor();
  await page.goBack();
  await page.getByRole("link", { name: "Image System" }).click();
  await page.locator(".image-lab-figure").first().waitFor();
  assert.equal(await page.locator(".image-lab-figure").count(), 6);
  await page.getByRole("combobox").selectOption("brahma");
  assert.match(
    await page.locator('p[role="status"]').innerText(),
    /Brahma.*fotografía registrada/i,
  );
  for (const path of [
    "/react/dev-hub/",
    "/react/dev-hub/design-system/",
    "/react/lab/images/",
  ]) {
    assert.equal((await page.goto(origin + path)).status(), 200);
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      path,
    );
  }
  const registry = await page.request.get(
    origin + "/react/assets/product-images.json",
  );
  assert.equal(registry.status(), 200);
  assert.match(registry.headers()["content-type"], /application\/json/);

  assert.deepEqual(errors, []);
  console.log(
    "PASS: rutas, teclado, consola, navegación comercial y seis anchos.",
  );
} finally {
  await browser?.close();
  server.close();
}
