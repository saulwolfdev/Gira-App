// The original prototype stays intact. Its published laboratory copy uses the shared registry.
export function withLegacyProductImages(source, registry) {
  const photos = Object.fromEntries(
    Object.values(registry)
      .filter(({ photo }) => photo)
      .map(({ name, photo }) => [name, photo]),
  );
  const marker = "function bottle(i){";
  if (!source.includes(marker))
    throw new Error("No se encontró el render de botellas V7.");
  const imageCode = [
    "const photo = giraProductPhotos[P[i].n];",
    "if (photo) {",
    "  const x = photo.presentation?.position?.split(' ')[0] || '50%';",
    "  const fade = photo.presentation?.fadeFoot ? ' data-fade-foot' : '';",
    "  const candidates = photo.optimizedSrc ? '<source type=\"image/webp\" srcset=\"../' + E(photo.optimizedSrc) + '\">' : '';",
    "  return '<picture class=\"bottle bottle-photo\" style=\"--photo-x:' + E(x) + '\"' + fade + '>' + candidates + '<img src=\"../' + E(photo.src) + '\" width=\"' + photo.width + '\" height=\"' + photo.height + '\" alt=\"' + E(photo.alt) + '\"></picture>';",
    "}",
  ].join("\n");
  return (
    "const giraProductPhotos = " +
    JSON.stringify(photos) +
    ";\n" +
    source.replace(marker, marker + "\n" + imageCode + "\n")
  );
}
