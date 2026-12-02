import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "@playwright/test";
import { servePreview } from "../scripts/static-server.mjs";

const server = await servePreview({ port: 0, host: "127.0.0.1" });

const artifacts = "test-results/home";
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

  for (const width of [320, 390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    const metrics = [];
    for (const [name, path] of [
      ["html", "/index.html"],
      ["react", "/react/"],
    ]) {
      await page.goto(origin + path);
      await page.locator(".tile").first().waitFor();
      const layout = await page.evaluate(() => {
        const rectangles = Object.fromEntries(
          [
            "header",
            ".hero",
            ".hero h1",
            ".hero .bottle",
            ".cta",
            ".tiles",
            "nav",
          ].map((selector) => {
            const { x, y, width, height } = document
              .querySelector(selector)
              .getBoundingClientRect();
            return [selector, [x, y, width, height]];
          }),
        );
        return {
          rectangles,
          pageWidth: document.documentElement.scrollWidth,
          viewport: window.innerWidth,
        };
      });
      assert.equal(
        layout.pageWidth,
        layout.viewport,
        name + " desborda a " + width,
      );
      metrics.push(layout.rectangles);
      if (width !== 320)
        await page.screenshot({
          path: artifacts + "/" + width + "-" + name + ".png",
        });
    }
    console.log("Geometría", width, JSON.stringify(metrics));
    for (const [selector, original] of Object.entries(metrics[0])) {
      for (const [index, value] of original.entries()) {
        assert.ok(
          Math.abs(value - metrics[1][selector][index]) <= 2,
          selector + " difiere a " + width,
        );
      }
    }
  }

  await page.keyboard.press("Tab");
  assert.equal(
    await page.locator(":focus").getAttribute("aria-label"),
    "Volver",
  );
  assert.equal(
    await page
      .locator(":focus")
      .evaluate((element) => getComputedStyle(element).outlineStyle),
    "solid",
  );
  await page.getByRole("link", { name: "Explorar combos" }).click();
  await page.locator('[data-a="product:0"]').first().waitFor();
  await page.goBack();
  await page.getByRole("link", { name: /Brahma/ }).click();
  assert.match(await page.locator("h1").innerText(), /Brahma/);
  await page.getByRole("button", { name: "Continuar con envases" }).click();
  await page.getByRole("button", { name: "Agregar al carrito" }).click();
  assert.equal(await page.locator("h1").innerText(), "Mi carrito");
  await page.goto(origin + "/react/");
  await page.getByRole("link", { name: "Carrito", exact: true }).click();
  assert.match(await page.locator("main").innerText(), /Brahma/);
  await page.goBack();
  await page.getByRole("link", { name: /Laboratorio UX/ }).click();
  await page.locator("#jump").waitFor();

  for (const [path, selector] of [
    ["/", ".hero"],
    ["/admin.html", "main"],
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
    /Brahma.*provisional/i,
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
    "PASS: rutas, teclado, consola, navegación y geometría comparada.",
  );
} finally {
  await browser?.close();
  server.close();
}
