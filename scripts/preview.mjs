import { access } from "node:fs/promises";
import { parseArgs } from "node:util";
import { servePreview } from "./static-server.mjs";

const { values } = parseArgs({
  options: {
    ecosystem: { type: "boolean", default: false },
    host: { type: "string", default: "127.0.0.1" },
    port: { type: "string", default: "4173" },
  },
});

try {
  await access(
    values.ecosystem ? "ecosystem/index.html" : "preview/react/index.html",
  );
  await servePreview({
    host: values.host,
    port: Number(values.port),
    ecosystem: values.ecosystem,
  });
  const host = values.host === "0.0.0.0" ? "127.0.0.1" : values.host;
  console.log(
    "Home React: http://" +
      host +
      ":" +
      values.port +
      (values.ecosystem ? "/" : "/react/"),
  );
  console.log(
    "Simulador HTML: http://" +
      host +
      ":" +
      values.port +
      (values.ecosystem ? "/mock/" : "/"),
  );
} catch (error) {
  if (error.code === "ENOENT")
    console.error(
      "Generá la compilación con npm run " +
        (values.ecosystem ? "build:ecosystem" : "build:preview") +
        ".",
    );
  else if (error.code === "EADDRINUSE")
    console.error("Puerto ocupado. Usá npm run preview -- --port 4174.");
  else console.error(error.message);
  process.exitCode = 1;
}
