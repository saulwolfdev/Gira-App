import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const legacyRoutes = [
  { source: "/admin", destination: "/design-lab/admin.html" },
  { source: "/mock", destination: "/design-lab/index.html" },
  { source: "/studio", destination: "/studio/index.html" },
  { source: "/design-system", destination: "/design-system/index.html" },
  { source: "/storybook", destination: "http://127.0.0.1:6006/" },
  { source: "/index.html", destination: "/design-lab/cliente.html" },
  { source: "/admin.html", destination: "/design-lab/admin.html" },
  { source: "/app.js", destination: "/design-lab/app.js" },
  { source: "/styles.css", destination: "/design-lab/styles.css" },
];

export default function config(phase: string): NextConfig {
  const shared = {
    // AGENTS.md es mantenido por el proyecto.
    agentRules: false,
    experimental: { agentUpgrade: false as const },
    trailingSlash: true,
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  };

  if (phase === PHASE_DEVELOPMENT_SERVER) {
    return {
      ...shared,
      async redirects() {
        return legacyRoutes.map((route) => ({ ...route, permanent: false }));
      },
    };
  }

  return { ...shared, output: "export" };
}
