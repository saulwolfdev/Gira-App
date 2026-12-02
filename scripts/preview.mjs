import { access } from "node:fs/promises";
import { parseArgs } from "node:util";
import { servePreview } from "./static-server.mjs";

const { values } = parseArgs({
  options: {
    host: { type: "string", default: "127.0.0.1" },
    port: { type: "string", default: "4173" },
  },
});

try {
  await access("preview/react/index.html");
  await servePreview({ host: values.host, port: Number(values.port) });
  const host = values.host === "0.0.0.0" ? "127.0.0.1" : values.host;
  console.log("Home React: http://" + host + ":" + values.port + "/react/");
  console.log("Simulador HTML: http://" + host + ":" + values.port + "/");
} catch (error) {
  if (error.code === "ENOENT")
    console.error("Generá la compilación con npm run build:preview.");
  else if (error.code === "EADDRINUSE")
    console.error("Puerto ocupado. Usá npm run preview -- --port 4174.");
  else console.error(error.message);
  process.exitCode = 1;
}
