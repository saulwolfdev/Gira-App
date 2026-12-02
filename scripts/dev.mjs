import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { watchTokens } from "./generate-tokens.mjs";

const [mode, ...remaining] = process.argv.slice(2);
const all = mode === "--all";
const nextArgs = all ? remaining : process.argv.slice(2);
const require = createRequire(import.meta.url);
const next = require.resolve("next/dist/bin/next");

await import("./prepare.mjs");
const watcher = watchTokens();
let storybook;
let stopping = false;

const app = spawn(process.execPath, [next, "dev", "--webpack", ...nextArgs], {
  stdio: "inherit",
});

if (all) {
  try {
    const storybookCli = require
      .resolve("storybook/package.json")
      .replace(/package\.json$/, "dist/bin/dispatcher.js");
    storybook = spawn(
      process.execPath,
      [
        storybookCli,
        "dev",
        "--port",
        process.env.GIRA_STORYBOOK_PORT || "6006",
        "--ci",
        "--exact-port",
        "--host",
        "127.0.0.1",
      ],
      { stdio: "inherit" },
    );
    storybook.on("error", reportStorybookFailure);
    storybook.on("exit", (code, signal) => {
      if (!stopping) reportStorybookFailure(signal || code);
    });
  } catch (error) {
    reportStorybookFailure(error);
  }
}

function reportStorybookFailure(error) {
  console.warn(
    "[Storybook] Terminó o no pudo iniciar. React sigue activo.",
    error,
  );
}

function stopChild(child) {
  if (!child?.pid || child.exitCode !== null || child.signalCode !== null)
    return;
  if (process.platform === "win32") {
    // Next y Storybook pueden iniciar workers. Limitar el cierre al árbol que lanzamos.
    const stop = spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"], {
      windowsHide: true,
      stdio: "ignore",
    });
    stop.on("error", () => child.kill());
  } else {
    child.kill("SIGTERM");
  }
}

function stop(code) {
  if (stopping) return;
  stopping = true;
  watcher.close();
  stopChild(app);
  stopChild(storybook);
  process.exitCode = code;
}

app.on("error", (error) => {
  console.error(error);
  stop(1);
});
app.on("exit", (code) => stop(code ?? 1));
process.once("SIGINT", () => stop(0));
process.once("SIGTERM", () => stop(0));
