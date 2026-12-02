import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { watchTokens } from "./generate-tokens.mjs";

const [mode, ...remaining] = process.argv.slice(2);
const all = mode === "--all";
const nextArgs = all ? remaining : process.argv.slice(2);
const require = createRequire(import.meta.url);
const children = new Set();
const shutdown = new AbortController();
let watcher;
let stopping = false;
let starting = true;
let failed = false;

function option(args, names) {
  return args.reduce((value, arg, index) => {
    const [name, inlineValue] = arg.split("=", 2);
    return names.includes(name) ? (inlineValue ?? args[index + 1]) : value;
  }, undefined);
}

function finishIfIdle() {
  if (starting || children.size) return;
  watcher?.close();
  process.exitCode = failed ? 1 : 0;
}

function reportFailure(name, message) {
  failed = true;
  console.error("[" + name + "] " + message);
}

async function inspectPort(port, host, endpoint, identifiesProject) {
  const hosts =
    host && !["0.0.0.0", "::"].includes(host) ? [host] : ["127.0.0.1", "[::1]"];
  for (const address of hosts) {
    const hostname =
      address.includes(":") && !address.startsWith("[")
        ? "[" + address + "]"
        : address;
    const url = "http://" + hostname + ":" + port + endpoint;
    try {
      const response = await fetch(url, {
        redirect: "error",
        signal: AbortSignal.any([shutdown.signal, AbortSignal.timeout(20000)]),
      });
      if (response.ok && identifiesProject(await response.text())) {
        return { state: "reused", url };
      }
      return { state: "occupied" };
    } catch (error) {
      if (error.cause?.code !== "ECONNREFUSED") return { state: "occupied" };
    }
  }
  return { state: "free" };
}

function launch(name, args) {
  watcher ??= watchTokens();
  const child = spawn(process.execPath, args, { stdio: "inherit" });
  children.add(child);
  const finished = (error) => {
    if (!children.delete(child)) return;
    if (!stopping && error) reportFailure(name, error);
    if (!stopping) finishIfIdle();
  };
  child.once("error", (error) => finished(error.message));
  child.once("exit", (code, signal) => {
    finished(code === 0 ? undefined : "Terminó (" + (signal ?? code) + ").");
  });
}

async function start(name, port, host, endpoint, identifiesProject, args) {
  try {
    if (!/^\d+$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
      throw new Error("Puerto inválido: " + port);
    }
    const result = await inspectPort(port, host, endpoint, identifiesProject);
    if (stopping) return;
    if (result.state === "reused") {
      console.log(
        "[" +
          name +
          "] Instancia de GIRA reutilizada en " +
          new URL(result.url).origin,
      );
      return;
    }
    if (result.state === "occupied") {
      throw new Error(
        "El puerto " + port + " está ocupado por otro servicio o no responde.",
      );
    }
    launch(name, args());
  } catch (error) {
    if (!stopping) reportFailure(name, error.message);
  }
}

function stopChildren() {
  stopping = true;
  shutdown.abort();
  watcher?.close();
  for (const child of children) {
    if (!child.pid || child.exitCode !== null || child.signalCode !== null)
      continue;
    if (process.platform === "win32") {
      const stop = spawn(
        "taskkill.exe",
        ["/pid", String(child.pid), "/t", "/f"],
        {
          windowsHide: true,
          stdio: "ignore",
        },
      );
      stop.once("error", () => child.kill());
    } else {
      child.kill("SIGTERM");
    }
  }
  process.exitCode = 0;
}

process.once("SIGINT", stopChildren);
process.once("SIGTERM", stopChildren);

await import("./prepare.mjs");

const nextPortArg = option(nextArgs, ["-p", "--port"]);
const nextPort = nextPortArg ?? process.env.PORT ?? "3000";
const nextHost = option(nextArgs, ["-H", "--hostname"]);
const next = () => [
  require.resolve("next/dist/bin/next"),
  "dev",
  "--webpack",
  ...(all && nextPortArg === undefined ? ["--port", nextPort] : []),
  ...nextArgs,
];

if (!all) {
  if (!stopping) launch("Next", next());
} else {
  const storybookPort = process.env.GIRA_STORYBOOK_PORT || "6006";
  await Promise.all([
    start(
      "Next",
      nextPort,
      nextHost,
      (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/dev-hub/",
      (html) => html.includes("<title>Developer Hub · GIRA</title>"),
      next,
    ),
    start(
      "Storybook",
      storybookPort,
      "127.0.0.1",
      "/index.json",
      (body) => {
        const entries = JSON.parse(body).entries;
        return (
          entries?.["gira-home--demo"] &&
          entries?.["gira-producto-imagen--hero"]
        );
      },
      () => [
        require
          .resolve("storybook/package.json")
          .replace(/package\.json$/, "dist/bin/dispatcher.js"),
        "dev",
        "--port",
        storybookPort,
        "--ci",
        "--exact-port",
        "--host",
        "127.0.0.1",
      ],
    ),
  ]);
}

starting = false;
if (!stopping) finishIfIdle();
