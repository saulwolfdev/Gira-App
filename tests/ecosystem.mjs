import assert from "node:assert/strict";
import { chromium } from "@playwright/test";
import { servePreview } from "../scripts/static-server.mjs";

const server = await servePreview({
  host: "127.0.0.1",
  port: 0,
  ecosystem: true,
});
const origin = "http://127.0.0.1:" + server.address().port;
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.GIRA_BROWSER || "chrome",
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));

  for (const [route, selector] of [
    ["/", ".store-main"],
    ["/react/productos/", ".store-main"],
    ["/index.html", "#app"],
    ["/public/brand-studio/index.html", "main"],
    ["/public/design-lab/index.html", "h1"],
    ["/admin/", 'html[data-mode="admin"]'],
    ["/admin.html", 'html[data-mode="admin"]'],
    ["/mock/", "h1"],
    ["/lab/", "main"],
    ["/studio/", "#art"],
    ["/design-system/", "h1"],
    ["/storybook/", "#storybook-root, #root"],
    ["/workflow/", "h1"],
    ["/dev-hub/", "h1"],
  ]) {
    assert.equal((await page.goto(origin + route)).status(), 200, route);
    await page.locator(selector).first().waitFor();
    console.log("PASS", route);
  }

  await page.goto(origin + "/producto/brahma/");
  await page.getByRole("radio", { name: /x6/ }).check();
  await page.getByRole("radio", { name: "Tengo algunos" }).check();
  await page.getByRole("button", { name: "Sumar envases compatibles" }).click();
  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  await page
    .getByRole("link", { name: "Continuar al checkout de prueba" })
    .waitFor();
  assert.match(await page.locator("main").innerText(), /\$8\.000/);
  await page
    .getByRole("link", { name: "Continuar al checkout de prueba" })
    .click();
  await page.getByRole("heading", { name: "Mi carrito" }).waitFor();
  assert.match(await page.locator("main").innerText(), /Brahma/);

  const downloads = [
    "/tokens.generated.css",
    "/tokens.generated.json",
    "/design-system/templates/brand-studio.json",
    "/assets/product-images.json",
    "/public/assets/product-images.json",
  ];
  for (const route of downloads) {
    const response = await page.request.get(origin + route);
    assert.equal(response.status(), 200, route);
    if (route.endsWith(".json")) assert.ok(await response.json());
  }
  assert.deepEqual(errors, []);
} finally {
  await browser?.close();
  server.close();
}
