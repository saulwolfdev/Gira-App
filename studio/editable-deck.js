const encoder = new TextEncoder();
const emu = (pixels) => Math.round(pixels * 9525);
const escapeXml = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[character],
  );
const ns = {
  a: "http://schemas.openxmlformats.org/drawingml/2006/main",
  p: "http://schemas.openxmlformats.org/presentationml/2006/main",
  r: "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
};
const namespaces = Object.entries(ns)
  .map(([prefix, uri]) => "xmlns:" + prefix + '="' + uri + '"')
  .join(" ");
const declarations = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
const group =
  '<p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr><p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/><a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>';
const colorMap =
  '<p:clrMap bg1="lt1" tx1="dk1" bg2="lt2" tx2="dk2" accent1="accent1" accent2="accent2" accent3="accent3" accent4="accent4" accent5="accent5" accent6="accent6" hlink="hlink" folHlink="folHlink"/>';
const colorOverride = "<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr>";

function relationships(entries) {
  return (
    '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
    entries
      .map(
        ([id, type, target]) =>
          '<Relationship Id="' +
          id +
          '" Type="' +
          ns.r +
          "/" +
          type +
          '" Target="' +
          target +
          '"/>',
      )
      .join("") +
    "</Relationships>"
  );
}

function transform({ x, y, width, height }) {
  return (
    '<a:xfrm><a:off x="' +
    emu(x) +
    '" y="' +
    emu(y) +
    '"/><a:ext cx="' +
    emu(width) +
    '" cy="' +
    emu(height) +
    '"/></a:xfrm>'
  );
}

function fill(hex) {
  const value = /^#[a-f\d]{6}$/i.test(hex)
    ? hex.slice(1).toUpperCase()
    : "FFFFFF";
  return '<a:solidFill><a:srgbClr val="' + value + '"/></a:solidFill>';
}

function rectangle(layer, id) {
  return (
    '<p:sp><p:nvSpPr><p:cNvPr id="' +
    id +
    '" name="' +
    escapeXml(layer.name) +
    '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr>' +
    transform(layer) +
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>' +
    fill(layer.color) +
    "<a:ln><a:noFill/></a:ln></p:spPr></p:sp>"
  );
}

function textShape(layer, id) {
  const align = { left: "l", center: "ctr", right: "r" }[layer.align] || "l";
  const font = layer.font
    .split(",")[0]
    .trim()
    .replace(/^["']|["']$/g, "");
  const pointSize = Math.max(100, Math.round(layer.size * 75));
  const paragraphs = layer.lines
    .map(
      (line) =>
        '<a:p><a:pPr algn="' +
        align +
        '"><a:lnSpc><a:spcPct val="113000"/></a:lnSpc></a:pPr><a:r>' +
        '<a:rPr lang="es-AR" sz="' +
        pointSize +
        '" spc="' + Math.round((layer.tracking || 0)*75) + '" b="' +
        (Number(layer.weight) >= 700 ? 1 : 0) +
        '">' +
        (layer.outline ? '<a:ln w="19050">'+fill(layer.color)+'</a:ln><a:noFill/>' : fill(layer.color)) +
        '<a:latin typeface="' +
        escapeXml(font) +
        '"/></a:rPr><a:t>' +
        escapeXml(line) +
        "</a:t></a:r></a:p>",
    )
    .join("");
  return (
    '<p:sp><p:nvSpPr><p:cNvPr id="' +
    id +
    '" name="' +
    escapeXml(layer.name) +
    '"/><p:cNvSpPr txBox="1"/><p:nvPr/></p:nvSpPr><p:spPr>' +
    transform(layer) +
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom><a:noFill/><a:ln><a:noFill/></a:ln></p:spPr>' +
    '<p:txBody><a:bodyPr wrap="none" lIns="0" rIns="0" tIns="0" bIns="0" anchor="t"/><a:lstStyle/>' +
    paragraphs +
    "</p:txBody></p:sp>"
  );
}

function picture(layer, id, relation) {
  return (
    '<p:pic><p:nvPicPr><p:cNvPr id="' +
    id +
    '" name="' +
    escapeXml(layer.name) +
    '"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr/></p:nvPicPr>' +
    '<p:blipFill><a:blip r:embed="' +
    relation +
    '"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>' +
    "<p:spPr>" +
    transform(layer) +
    '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>'
  );
}

function crc32(bytes) {
  let crc = -1;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++)
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ -1) >>> 0;
}

function zipBlob(files) {
  const parts = [];
  const directory = [];
  let offset = 0;
  let directoryLength = 0;
  for (const [path, content] of Object.entries(files)) {
    const name = encoder.encode(path);
    const data =
      typeof content === "string"
        ? encoder.encode(declarations + content)
        : content;
    const crc = crc32(data);
    const local = new Uint8Array(30);
    const central = new Uint8Array(46);
    const l = new DataView(local.buffer);
    const c = new DataView(central.buffer);
    l.setUint32(0, 0x04034b50, true);
    l.setUint16(4, 20, true);
    l.setUint16(12, 33, true);
    l.setUint32(14, crc, true);
    l.setUint32(18, data.length, true);
    l.setUint32(22, data.length, true);
    l.setUint16(26, name.length, true);
    c.setUint32(0, 0x02014b50, true);
    c.setUint16(4, 20, true);
    central.set(local.subarray(4, 30), 6);
    c.setUint32(42, offset, true);
    parts.push(local, name, data);
    directory.push(central, name);
    offset += local.length + name.length + data.length;
    directoryLength += central.length + name.length;
  }
  const end = new Uint8Array(22);
  const footer = new DataView(end.buffer);
  footer.setUint32(0, 0x06054b50, true);
  footer.setUint16(8, directory.length / 2, true);
  footer.setUint16(10, directory.length / 2, true);
  footer.setUint32(12, directoryLength, true);
  footer.setUint32(16, offset, true);
  return new Blob([...parts, ...directory, end], {
    type: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  });
}

export function exportCanvaDeck({ width, height, layers }) {
  const files = {};
  const slideLinks = [
    ["rId1", "slideLayout", "../slideLayouts/slideLayout1.xml"],
  ];
  const shapes = layers
    .map((layer, index) => {
      const id = index + 2;
      if (layer.kind === "fill") return rectangle(layer, id);
      if (layer.kind === "text") return textShape(layer, id);
      const filename = "image" + id + ".png";
      const relation = "rId" + id;
      files["ppt/media/" + filename] = layer.bytes;
      slideLinks.push([relation, "image", "../media/" + filename]);
      return picture(layer, id, relation);
    })
    .join("");
  const parts = {
    "ppt/presentation.xml": "presentationml.presentation.main+xml",
    "ppt/slides/slide1.xml": "presentationml.slide+xml",
    "ppt/slideLayouts/slideLayout1.xml": "presentationml.slideLayout+xml",
    "ppt/slideMasters/slideMaster1.xml": "presentationml.slideMaster+xml",
    "ppt/theme/theme1.xml": "theme+xml",
  };
  files["[Content_Types].xml"] =
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
    '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
    '<Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>' +
    Object.entries(parts)
      .map(
        ([name, mime]) =>
          '<Override PartName="/' +
          name +
          '" ContentType="application/vnd.openxmlformats-officedocument.' +
          mime +
          '"/>',
      )
      .join("") +
    "</Types>";
  files["_rels/.rels"] = relationships([
    ["rId1", "officeDocument", "ppt/presentation.xml"],
  ]);
  files["ppt/presentation.xml"] =
    "<p:presentation " +
    namespaces +
    '><p:sldMasterIdLst><p:sldMasterId id="2147483648" r:id="rId1"/></p:sldMasterIdLst><p:sldIdLst><p:sldId id="256" r:id="rId2"/></p:sldIdLst><p:sldSz cx="' +
    emu(width) +
    '" cy="' +
    emu(height) +
    '"/><p:notesSz cx="6858000" cy="9144000"/></p:presentation>';
  files["ppt/_rels/presentation.xml.rels"] = relationships([
    ["rId1", "slideMaster", "slideMasters/slideMaster1.xml"],
    ["rId2", "slide", "slides/slide1.xml"],
  ]);
  files["ppt/slides/slide1.xml"] =
    "<p:sld " +
    namespaces +
    "><p:cSld><p:spTree>" +
    group +
    shapes +
    "</p:spTree></p:cSld>" +
    colorOverride +
    "</p:sld>";
  files["ppt/slides/_rels/slide1.xml.rels"] = relationships(slideLinks);
  files["ppt/slideLayouts/slideLayout1.xml"] =
    '<p:sldLayout type="blank" ' +
    namespaces +
    '><p:cSld name="GIRA"><p:spTree>' +
    group +
    "</p:spTree></p:cSld>" +
    colorOverride +
    "</p:sldLayout>";
  files["ppt/slideLayouts/_rels/slideLayout1.xml.rels"] = relationships([
    ["rId1", "slideMaster", "../slideMasters/slideMaster1.xml"],
  ]);
  files["ppt/slideMasters/slideMaster1.xml"] =
    "<p:sldMaster " +
    namespaces +
    "><p:cSld><p:spTree>" +
    group +
    "</p:spTree></p:cSld>" +
    colorMap +
    '<p:sldLayoutIdLst><p:sldLayoutId id="2147483649" r:id="rId1"/></p:sldLayoutIdLst><p:txStyles><p:titleStyle/><p:bodyStyle/><p:otherStyle/></p:txStyles></p:sldMaster>';
  files["ppt/slideMasters/_rels/slideMaster1.xml.rels"] = relationships([
    ["rId1", "slideLayout", "../slideLayouts/slideLayout1.xml"],
    ["rId2", "theme", "../theme/theme1.xml"],
  ]);
  const slots = [
    "dk1",
    "lt1",
    "dk2",
    "lt2",
    "accent1",
    "accent2",
    "accent3",
    "accent4",
    "accent5",
    "accent6",
    "hlink",
    "folHlink",
  ];
  const colors = [
    "000000",
    "FFFFFF",
    "202020",
    "EAEAEA",
    "CAFF00",
    "024C40",
    "4472C4",
    "ED7D31",
    "A5A5A5",
    "70AD47",
    "0563C1",
    "954F72",
  ];
  const palette = slots
    .map(
      (slot, index) =>
        "<a:" +
        slot +
        '><a:srgbClr val="' +
        colors[index] +
        '"/></a:' +
        slot +
        ">",
    )
    .join("");
  const genericFill = '<a:solidFill><a:schemeClr val="phClr"/></a:solidFill>';
  const genericLine =
    '<a:ln w="9525">' + genericFill + '<a:prstDash val="solid"/></a:ln>';
  files["ppt/theme/theme1.xml"] =
    '<a:theme xmlns:a="' +
    ns.a +
    '" name="GIRA"><a:themeElements><a:clrScheme name="GIRA">' +
    palette +
    '</a:clrScheme><a:fontScheme name="GIRA"><a:majorFont><a:latin typeface="Barlow Condensed"/><a:ea typeface=""/><a:cs typeface=""/></a:majorFont><a:minorFont><a:latin typeface="Roboto"/><a:ea typeface=""/><a:cs typeface=""/></a:minorFont></a:fontScheme><a:fmtScheme name="GIRA"><a:fillStyleLst>' +
    genericFill.repeat(3) +
    "</a:fillStyleLst><a:lnStyleLst>" +
    genericLine.repeat(3) +
    "</a:lnStyleLst><a:effectStyleLst>" +
    "<a:effectStyle><a:effectLst/></a:effectStyle>".repeat(3) +
    "</a:effectStyleLst><a:bgFillStyleLst>" +
    genericFill.repeat(3) +
    "</a:bgFillStyleLst></a:fmtScheme></a:themeElements></a:theme>";
  return zipBlob(files);
}
