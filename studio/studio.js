import { brandFields, renderBrand } from "./brand-type.js";
import { exportCanvaDeck } from "./editable-deck.js";

const element = (id) => document.getElementById(id);
const canvas = element("art");
let context = canvas.getContext("2d");
const status = (value) => {
  element("status").textContent = value;
};
const contractUrl = "../design-system/templates/brand-studio.json";
let exportLayers;
let layerName;
const copyFields = ["headline", "subtitle", "price", "cta"];
const editableFields = [
  ...copyFields,
  ...brandFields,
  "brand-name",
  "template",
  "format",
  "accent",
  "scale",
  "position",
  "vertical",
  "glow",
  "gradient",
  "layout",
  "brightness",
  "contrast",
  "opacity",
  "rotation",
  "product-layer",
  "crop",
  "margin",
  "pack",
];
const imageSlots = { asset: null, background: null };
const generations = { asset: 0, background: 0 };
const photos = new Map();
let contract;
let brandName;

function value(id) {
  return element(id).value;
}
function percentage(id) {
  return Number(value(id)) / 100;
}
function token(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}
function setOption(select, value, text) {
  select.add(new Option(text, value));
}

function activeTemplate() {
  return contract.templates.find((entry) => entry.id === value("template"));
}

function applyTemplate() {
  const preset = activeTemplate();
  copyFields.forEach((field) => {
    element(field).value = preset.copy[field];
  });
  const wasBrand = !element("brand-controls").hidden;
  element("brand-controls").hidden = !preset.brand;
  for (const id of ["price","pack","registered-asset","library-thumbnails","library-status","asset","background","layout","brightness","contrast","scale","position","vertical","opacity","rotation","product-layer","crop","margin","gradient","glow"]) {
    element(id).hidden = Boolean(preset.brand);
    document.querySelector('label[for="'+id+'"]')?.toggleAttribute("hidden",Boolean(preset.brand));
  }
  if (wasBrand && !preset.brand) element("accent").value=token(contract.roles.accent);
  if (preset.brand) {
    clearImages();
    const b = preset.brand;
    const fields = {"brand-code":b.code,"brand-font":"Roboto","brand-weight":"900","brand-bg":b.bg,"brand-fg":b.fg,"brand-muted":b.bg.toLowerCase()==="#c6ff00"?"#41463b":b.bg.toLowerCase()==="#edede7"?"#555750":"#a9aeaa","brand-type":b.composition,"brand-symbol":b.symbol,"brand-size":"100","brand-space":"-2","brand-leading":"100","brand-symbol-opacity":"65",accent:b.accent};
    for (const [id,val] of Object.entries(fields)) element(id).value=val;
  }
  if (preset.brand) void document.fonts?.load('900 24px "Roboto"').then(draw).catch(()=>{});
  element("layout").value = "auto";
  element("pack").value = "";
  const target = contract.layouts[preset.layout].product;
  element("position").value = target[0] * 100;
  element("vertical").value = target[1] * 100;
  draw();
}

function wrap(text, width) {
  const lines = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/)) {
      const next = line ? line + " " + word : word;
      if (context.measureText(next).width > width && line) {
        lines.push(line);
        line = word;
      } else line = next;
    }
    lines.push(line);
  }
  return lines;
}

function textBlock(text, box, appearance) {
  if (!text) return box.y;
  const { x, y, width, height } = box;
  const { weight, color, font, align } = appearance;
  let size = Math.max(12, appearance.size);
  let lines;
  do {
    context.font = weight + " " + size + "px " + font;
    lines = wrap(text, width);
    if (
      lines.length * size * 1.13 <= height &&
      lines.every((line) => context.measureText(line).width <= width)
    )
      break;
    size -= 2;
  } while (size > 12);
  context.fillStyle = color;
  context.textBaseline = "top";
  context.textAlign = align;
  const anchor =
    x + (align === "center" ? width / 2 : align === "right" ? width : 0);
  const visibleLines = [];
  for (const [index, line] of lines.entries()) {
    const top = y + index * size * 1.13;
    if (top + size > y + height + 1) break;
    context.fillText(line, anchor, top, width);
    visibleLines.push(line);
  }
  if (visibleLines.length)
    exportLayers?.push({
      kind: "text",
      name: layerName,
      ...box,
      size,
      weight,
      color,
      font,
      align,
      lines: visibleLines,
    });
  return Math.min(y + height, y + lines.length * size * 1.13);
}

function cover(image, width, height) {
  const scale = Math.max(width / image.width, height / image.height);
  context.drawImage(
    image,
    (width - image.width * scale) / 2,
    (height - image.height * scale) / 2,
    image.width * scale,
    image.height * scale,
  );
}

function drawProduct(image, width, height) {
  const trim = percentage("crop");
  const cropWidth = image.width * (1 - trim * 2);
  const cropHeight = image.height * (1 - trim * 2);
  const scale = Math.min(
    (height * percentage("scale")) / cropHeight,
    (width * 0.8) / cropWidth,
  );
  const imageWidth = cropWidth * scale;
  const imageHeight = cropHeight * scale;
  context.save();
  context.globalAlpha = percentage("opacity");
  context.filter =
    "brightness(" +
    value("brightness") +
    "%) contrast(" +
    value("contrast") +
    "%)";
  context.translate(
    width * percentage("position"),
    height * percentage("vertical") - imageHeight / 2,
  );
  context.rotate((Number(value("rotation")) * Math.PI) / 180);
  context.shadowColor = "rgb(0 0 0 / .55)";
  context.shadowBlur = Math.min(width, height) * 0.035;
  context.drawImage(
    image,
    image.width * trim,
    image.height * trim,
    cropWidth,
    cropHeight,
    -imageWidth / 2,
    -imageHeight / 2,
    imageWidth,
    imageHeight,
  );
  context.restore();
}

function canvaEditorUrl(candidate) {
  try {
    const url = new URL(candidate);
    const isEditor =
      /^\/design\/DA[\w-]+(?:\/[\w-]+)?\/edit\/?$/.test(url.pathname) ||
      /^\/d\/[\w-]+\/?$/.test(url.pathname);
    return url.origin === "https://www.canva.com" &&
      !url.username &&
      !url.password &&
      isEditor
      ? url.href
      : null;
  } catch {
    return null;
  }
}

function currentCanvaUrl() {
  return canvaEditorUrl(
    activeTemplate().canva[value("format")] ??
      contract.canvaReference?.[value("format")],
  );
}

function capturePicture(source, name, trim) {
  let { width, height } = source;
  let x = 0,
    y = 0;
  if (trim) {
    const { data } = source.getContext("2d").getImageData(0, 0, width, height);
    let right = -1,
      bottom = -1;
    x = width;
    y = height;
    for (let row = 0; row < height; row++) {
      for (let column = 0; column < width; column++) {
        if (!data[(row * width + column) * 4 + 3]) continue;
        x = Math.min(x, column);
        y = Math.min(y, row);
        right = Math.max(right, column);
        bottom = Math.max(bottom, row);
      }
    }
    if (right < 0) return;
    width = right - x + 1;
    height = bottom - y + 1;
    const clipped = document.createElement("canvas");
    clipped.width = width;
    clipped.height = height;
    clipped
      .getContext("2d")
      .drawImage(source, x, y, width, height, 0, 0, width, height);
    source = clipped;
  }
  const base64 = source.toDataURL("image/png").split(",")[1];
  exportLayers.push({
    kind: "picture",
    name,
    x,
    y,
    width,
    height,
    bytes: Uint8Array.from(atob(base64), (character) =>
      character.charCodeAt(0),
    ),
  });
}

function draw() {
  if (!contract) return;
  const { width, height } = contract.formats[value("format")];
  if (activeTemplate().brand) {
    renderBrand(canvas,value,exportLayers,capturePicture,width,height);
    element("canva").disabled=false;
    element("canva-reference").hidden=true;
    element("canva-status").textContent="PPTX con textos y fondo editables, y símbolo como capa gráfica separada. Importalo en Canva.";
    return;
  }
  const layout = contract.layouts[activeTemplate().layout];
  const color = Object.fromEntries(
    Object.entries(contract.roles).map(([key, name]) => [key, token(name)]),
  );
  color.accent = value("accent");
  canvas.width = width;
  canvas.height = height;
  const narrow = height <= 630;
  const unit = Math.min(height, width);
  const inset = percentage("margin");
  const [layoutX, layoutY, layoutWidth] = layout.text;
  const align = value("layout") === "auto" ? layout.align : value("layout");
  const textWidth =
    (imageSlots.asset ? layoutWidth : Math.max(layoutWidth, 0.84)) * width -
    inset * width * 2;
  const textX =
    align === "center"
      ? (width - textWidth) / 2
      : align === "right"
        ? width - textWidth - (0.07 + inset) * width
        : Math.min(layoutX, imageSlots.asset ? 0.08 : 0.1) * width +
          inset * width;
  const textY = (narrow ? Math.min(layoutY, 0.27) : layoutY) * height;
  const priceY = (narrow ? 0.72 : 0.73) * height;
  const footerY = Math.min(layout.footer[1], narrow ? 0.87 : 0.86) * height;
  const logoBox = {
    x: (layout.logo[0] + inset) * width,
    y: layout.logo[1] * height,
    width: width * (0.8 - inset),
    height: height * 0.17,
  };
  const text = (
    content,
    x,
    y,
    maxWidth,
    maxHeight,
    size,
    kind,
    role,
    textAlign = align,
  ) =>
    textBlock(
      content,
      { x, y, width: maxWidth, height: maxHeight },
      {
        size,
        weight: kind === "display" ? "900" : "500",
        color: color[role],
        font: color[kind],
        align: textAlign,
      },
    );
  let headlineEnd = textY;
  let subtitle = value("subtitle");
  if (value("pack"))
    subtitle = ["Pack x" + value("pack"), subtitle].filter(Boolean).join(" · ");

  const painters = {
    canvas() {
      context.fillStyle = color.canvas;
      context.fillRect(0, 0, width, height);
    },
    background() {
      if (imageSlots.background) cover(imageSlots.background, width, height);
    },
    gradient() {
      const effect = context.createLinearGradient(0, 0, width, height);
      effect.addColorStop(0, color.canvas);
      effect.addColorStop(1, color.accent);
      context.save();
      context.globalAlpha = percentage("gradient") * 0.5;
      context.fillStyle = effect;
      context.fillRect(0, 0, width, height);
      context.restore();
    },
    light() {
      const [x, y, radius] = layout.halo;
      const effect = context.createRadialGradient(
        x * width,
        y * height,
        0,
        x * width,
        y * height,
        width * radius,
      );
      effect.addColorStop(0, color.accent);
      effect.addColorStop(1, "transparent");
      context.save();
      context.globalAlpha = percentage("glow") * 0.6;
      context.fillStyle = effect;
      context.fillRect(0, 0, width, height);
      context.restore();
    },
    product() {
      if (imageSlots.asset) drawProduct(imageSlots.asset, width, height);
    },
    logo() {
      textBlock(value("brand-name"), logoBox, {
        size: unit * 0.104,
        weight: "900",
        font: color.display,
        color: color.accent,
        align: "left",
      });
    },
    headline() {
      const limit = Math.max(
        unit * 0.11,
        Math.min((priceY - textY) * 0.65, height * 0.32),
      );
      headlineEnd = text(
        value("headline"),
        textX,
        textY,
        textWidth,
        limit,
        unit * layout.display,
        "display",
        "foreground",
      );
    },
    subtitle() {
      text(
        subtitle,
        textX,
        headlineEnd + unit * 0.022,
        textWidth,
        Math.max(unit * 0.07, priceY - headlineEnd - unit * 0.023),
        unit * 0.045,
        "body",
        "muted",
      );
    },
    price() {
      text(
        value("price"),
        textX,
        priceY,
        textWidth,
        height * 0.12,
        unit * 0.077,
        "display",
        "accent",
      );
    },
    cta() {
      text(
        value("cta"),
        textX,
        footerY,
        textWidth,
        height * 0.085,
        unit * 0.042,
        "body",
        "foreground",
      );
    },
    age() {
      text(
        "SOLO PARA MAYORES DE 18 AÑOS",
        width * (0.07 + inset),
        height * 0.951,
        width * 0.86,
        height * 0.047,
        Math.max(12, unit * 0.023),
        "body",
        "muted",
        "left",
      );
    },
  };
  const order = [...contract.layers];
  if (value("product-layer") !== "original") {
    const productIndex = order.findIndex(({ id }) => id === "product");
    const [product] = order.splice(productIndex, 1);
    const target = order.findIndex(
      ({ id }) =>
        id === (value("product-layer") === "front" ? "age" : "gradient"),
    );
    order.splice(target, 0, product);
  }
  for (const { id } of order) {
    layerName = id;
    const picture =
      id === "gradient" ||
      id === "light" ||
      (id === "background" && imageSlots.background) ||
      (id === "product" && imageSlots.asset);
    if (exportLayers && picture) {
      const layer = document.createElement("canvas");
      layer.width = width;
      layer.height = height;
      const destination = context;
      context = layer.getContext("2d");
      try {
        painters[id]();
      } finally {
        context = destination;
      }
      context.drawImage(layer, 0, 0);
      capturePicture(layer, id, id === "product");
      continue;
    }
    if (id === "canvas")
      exportLayers?.push({
        kind: "fill",
        name: id,
        x: 0,
        y: 0,
        width,
        height,
        color: color.canvas,
      });
    painters[id]();
  }
  element("canva").disabled = false;
  element("canva-reference").hidden = !currentCanvaUrl();
  element("canva-reference").href = currentCanvaUrl() || "#";
  element("canva-status").textContent = currentCanvaUrl()
    ? "Descarga un PPTX con capas separadas. Importalo en Canva como un diseño nuevo. La referencia Feed se abre por separado."
    : "Descarga un PPTX con capas separadas. Importalo en Canva como un diseño nuevo. Este formato no tiene una referencia vinculada.";
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function replaceImage(id, source) {
  const generation = ++generations[id];
  try {
    const next = await createImageBitmap(source);
    if (generation !== generations[id]) {
      next.close();
      return;
    }
    imageSlots[id]?.close();
    imageSlots[id] = next;
    draw();
    status("Imagen cargada");
  } catch {
    if (generation === generations[id]) status("No se pudo abrir la imagen");
  }
}

function clearImages() {
  for (const id of Object.keys(imageSlots)) {
    generations[id]++;
    imageSlots[id]?.close();
    imageSlots[id] = null;
    element(id).value = "";
  }
  element("registered-asset").value = "";
}

function imageSnapshot(image) {
  if (!image) return null;
  const copy = document.createElement("canvas");
  copy.width = image.width;
  copy.height = image.height;
  copy.getContext("2d").drawImage(image, 0, 0);
  return copy.toDataURL("image/png");
}

async function decodeImage(data) {
  if (data === null || data === undefined) return null;
  if (typeof data !== "string" || !data.startsWith("data:image/png;base64,"))
    throw Error("Imagen inválida");
  return createImageBitmap(await (await fetch(data)).blob());
}

function restoreDefaults() {
  element("brand-name").value = brandName;
  element("accent").value = token(contract.roles.accent);
  const defaults = {
    scale: 65,
    glow: 45,
    gradient: 25,
    brightness: 100,
    contrast: 100,
    opacity: 100,
    rotation: 0,
    crop: 0,
    margin: 0,
  };
  for (const [id, number] of Object.entries(defaults))
    element(id).value = number;
  element("product-layer").value = "original";
  applyTemplate();
}

async function restoreProject(file) {
  const images = [];
  try {
    const record = JSON.parse(await file.text());
    if (
      ![2, 3].includes(record.version) ||
      !record.fields ||
      typeof record.fields !== "object"
    )
      throw Error("Proyecto inválido");
    const fields = { ...record.fields };
    if (record.version === 2)
      fields.template = contract.templates[Number(fields.template)]?.id;
    if (
      !Object.hasOwn(contract.formats, fields.format) ||
      !contract.templates.some(({ id }) => id === fields.template)
    )
      throw Error("Formato o plantilla inválidos");
    images.push(await decodeImage(record.product));
    images.push(await decodeImage(record.background));
    clearImages();
    element("template").value = fields.template;
    element("format").value = fields.format;
    restoreDefaults();
    for (const key of editableFields)
      if (typeof fields[key] === "string") {
        const input = element(key);
        if (
          input instanceof HTMLSelectElement &&
          ![...input.options].some((option) => option.value === fields[key])
        )
          continue;
        input.value = fields[key];
      }
    [imageSlots.asset, imageSlots.background] = images.splice(0);
    draw();
    status("Proyecto recuperado");
  } catch {
    images.forEach((image) => image?.close());
    status("No se pudo recuperar el proyecto");
  }
}

async function loadLibrary() {
  const urls = [
    "../assets/product-images.json",
    "../public/assets/product-images.json",
  ];
  for (const route of urls) {
    try {
      const response = await fetch(route);
      if (!response.ok) continue;
      const registry = await response.json();
      for (const [id, entry] of Object.entries(registry)) {
        if (!entry.active || !entry.photo?.src || !/^assets\//.test(entry.photo.src)) continue;
        const resource = entry.photo.optimizedSrc || entry.photo.src;
        if (!/^assets\//.test(resource)) continue;
        const photo = new URL("../" + resource, response.url);
        photos.set(id, photo);
        const thumbnail = document.createElement("button");
        thumbnail.type = "button";
        thumbnail.className = "library-photo";
        thumbnail.setAttribute(
          "aria-label",
          "Usar fotografía de " + entry.name,
        );
        const image = document.createElement("img");
        image.src = photo.href;
        image.alt = "";
        image.loading = "lazy";
        thumbnail.append(image, document.createTextNode(entry.name));
        thumbnail.onclick = () => {
          element("registered-asset").value = id;
          element("registered-asset").dispatchEvent(new Event("change"));
        };
        element("library-thumbnails").append(thumbnail);
        setOption(element("registered-asset"), id, entry.name);
      }
      break;
    } catch {
      /* The historical root and the generated app expose different asset paths. */
    }
  }
  element("library-status").textContent = photos.size
    ? ""
    : "La biblioteca todavía no tiene fotografías aprobadas.";
}

async function boot() {
  try {
    const [response, foundationsResponse] = await Promise.all([
      fetch(contractUrl),
      fetch("../design-system/tokens.json"),
    ]);
    if (!response.ok || !foundationsResponse.ok)
      throw Error("Contrato inaccesible");
    const [templates, foundations] = await Promise.all([
      response.json(),
      foundationsResponse.json(),
    ]);
    for (const format of Object.values(templates.formats)) {
      [format.width, format.height] = foundations.formats[format.dimensions];
    }
    contract = {
      ...templates,
      layers: [...templates.layers].sort((a, b) => a.order - b.order),
    };
    brandName =
      JSON.parse(token("--identity-commercial-name") || '"GIRA"') + ".";
    for (const { id, label } of contract.templates)
      setOption(element("template"), id, label);
    for (const id of contract.formatOrder) {
      const { label, width, height } = contract.formats[id];
      setOption(element("format"), id, label + " · " + width + " × " + height);
    }
    for (const id of editableFields)
      element(id).addEventListener(
        "input",
        id === "template" ? applyTemplate : id === "brand-font" || id === "brand-weight" ? () => { draw(); void document.fonts?.load(value("brand-weight") + " 24px \"" + value("brand-font") + "\"").then(draw).catch(()=>{}); } : draw,
      );
    for (const id of Object.keys(imageSlots))
      element(id).addEventListener("change", (event) => {
        if (event.target.files[0]) {
          if (id === "asset") element("registered-asset").value = "";
          void replaceImage(id, event.target.files[0]);
        }
      });
    element("registered-asset").onchange = async () => {
      const url = photos.get(value("registered-asset"));
      const request = ++generations.asset;
      if (!url) {
        imageSlots.asset?.close();
        imageSlots.asset = null;
        draw();
        return;
      }
      try {
        const response = await fetch(url);
        if (!response.ok) throw Error();
        const blob = await response.blob();
        if (request === generations.asset) await replaceImage("asset", blob);
      } catch {
        if (request === generations.asset)
          status("No se pudo abrir la fotografía registrada");
      }
    };
    element("clear").onclick = () => {
      clearImages();
      draw();
    };
    element("reset").onclick = () => {
      clearImages();
      restoreDefaults();
    };
    element("export").onclick = () =>
      canvas.toBlob((blob) => {
        if (!blob) {
          status("Error de exportación");
          return;
        }
        download(blob, activeTemplate().id + "-" + value("format") + ".png");
        status("PNG generado");
      }, "image/png");
    element("save").onclick = () => {
      const fields = Object.fromEntries(
        editableFields.map((field) => [field, value(field)]),
      );
      const { width, height } = contract.formats[fields.format];
      const project = {
        version: 3,
        fields,
        dimensions: { width, height },
        product: imageSnapshot(imageSlots.asset),
        background: imageSnapshot(imageSlots.background),
      };
      download(
        new Blob([JSON.stringify(project)], { type: "application/json" }),
        "gira-project.json",
      );
    };
    element("load").onclick = () => element("project").click();
    element("project").onchange = async (event) => {
      if (event.target.files[0]) await restoreProject(event.target.files[0]);
      event.target.value = "";
    };
    element("canva").onclick = () => {
      try {
        exportLayers = [];
        draw();
        const deck = exportCanvaDeck({
          width: canvas.width,
          height: canvas.height,
          layers: exportLayers,
        });
        download(deck, activeTemplate().id + "-" + value("format") + ".pptx");
        status("PPTX descargado. Importalo en Canva para continuar.");
      } catch {
        status(
          "No se pudo preparar la composición editable. Volvé a intentar.",
        );
      } finally {
        exportLayers = undefined;
      }
    };
    restoreDefaults();
    void document.fonts?.ready.then(draw);
    void loadLibrary();
  } catch {
    status("No se pudo cargar el contrato de Brand Studio");
    element("canva-status").textContent =
      "La vinculación de Canva requiere un contrato de plantillas disponible.";
  }
}

void boot();
