import tokens from "../../../design-system/tokens/semantic.json";
import type { Metadata } from "next";
import { CommandCopy } from "./command-copy";
import styles from "./hub.module.css";

export const metadata: Metadata = {
  title: "Developer Hub · " + tokens.identity["commercial-name"].$value,
  description: "Entornos de desarrollo y documentación técnica de GIRA.",
  robots: { index: false, follow: false },
};

type Destination = {
  title: string;
  href: string;
  description: string;
};

function DestinationList({ destinations }: { destinations: Destination[] }) {
  return (
    <ul className={styles.entries}>
      {destinations.map(({ title, href, description }) => (
        <li className={styles.entry} key={title}>
          <h3>
            <a href={href}>{title}</a>
          </h3>
          <p>{description}</p>
          <p>
            <code className={styles.url}>{href}</code>
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function DeveloperHubPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const designSystem = basePath + "/dev-hub/design-system/";
  const storybook = "http://127.0.0.1:6006/";
  const ecosystem = process.env.NEXT_PUBLIC_GIRA_ECOSYSTEM === "1";
  const preview = "http://127.0.0.1:4173/";

  return (
    <main className={styles.page}>
      <h1>Developer Hub</h1>
      <p>
        Entornos de {tokens.identity["commercial-name"].$value} /{" "}
        {tokens.identity["concept-name"].$value}.
      </p>
      <section aria-labelledby="hub-start">
        <h2 id="hub-start">Arranque rápido</h2>
        <CommandCopy command="npm run dev:all" />
      </section>

      <section aria-labelledby="hub-product">
        <h2 id="hub-product">Producto y prototipos</h2>
        <DestinationList
          destinations={[
            {
              title: "Home React",
              href: basePath + "/",
              description: "Entrada comercial en React.",
            },
            {
              title: "Workflow",
              href: basePath + "/workflow/",
              description:
                "Recorrido de compra, decisiones y escenarios del simulador.",
            },
            {
              title: "Aplicación simulada",
              href: basePath ? "/" : "/design-lab/cliente.html?view=home",
              description: basePath
                ? "Entrada HTML en la raíz de esta preview."
                : "Inicio del simulador comercial.",
            },
            {
              title: "Prototipos HTML",
              href: basePath + "/design-lab/index.html",
              description: "Índice de prototipos y escenarios UX.",
            },
            {
              title: "Simulador de compra",
              href: basePath + "/design-lab/cliente.html?view=catalog",
              description: "Catálogo, combos y compra de demostración.",
            },
            {
              title: "Administrador mock",
              href: basePath + "/design-lab/admin.html",
              description:
                "Administración del simulador con datos de demostración.",
            },
          ]}
        />
      </section>

      <section aria-labelledby="hub-design">
        <h2 id="hub-design">Diseño y componentes</h2>
        <DestinationList
          destinations={[
            {
              title: "Design Lab",
              href: basePath + "/lab/",
              description: "Exploraciones con componentes reales.",
            },
            {
              title: "Design System",
              href: designSystem,
              description: "Especificaciones y referencias del sistema.",
            },
            {
              title: "Foundations",
              href: designSystem + "#foundations",
              description:
                "Identidad, layout, interacción y tratamiento fotográfico.",
            },
            {
              title: "Design Tokens",
              href: designSystem + "#tokens",
              description: "Primitivos, semánticos y de componente.",
            },
            {
              title: "UI Library",
              href: designSystem + "#ui-library",
              description: "Contratos, patrones y demos de componentes.",
            },
            {
              title: "Image System",
              href: basePath + "/lab/images/",
              description:
                "Image Lab para comparar un recurso en distintos contextos.",
            },
            {
              title: "Brand Studio",
              href: "/studio/",
              description:
                "Editor de plantillas con exportación PNG y proyectos recuperables.",
            },
            {
              title: "Documentación",
              href: designSystem + "#documentation",
              description: "Guía de VS Code, arquitectura y publicación.",
            },
          ]}
        />
      </section>

      <section aria-labelledby="hub-development">
        <h2 id="hub-development">Entornos y publicación</h2>
        <DestinationList
          destinations={[
            {
              title: "GIRA público",
              href: "https://gira-app.netlify.app/",
              description: "Versión pública estable.",
            },
            {
              title: "Storybook público",
              href: "https://gira-app.netlify.app/storybook/",
              description:
                "Catálogo de componentes en el dominio público de GIRA.",
            },
            {
              title: "GitHub",
              href: "https://github.com/saulwolfdev/Gira-App",
              description: "Repositorio y cambios versionados.",
            },
            {
              title: "Netlify",
              href: "https://app.netlify.com/projects/gira-app/deploys",
              description: "Historial de deploys y publicación.",
            },
            {
              title: "Sistema de diseño público",
              href: "/design-system/",
              description: "Galería HTML y tokens de marca.",
            },
            {
              title: "Canva",
              href: "/studio/",
              description:
                "Handoff por plantilla. Requiere un enlace de diseño autorizado para continuar en Canva.",
            },
          ]}
        />
        <h3>Descargar tokens</h3>
        <ul>
          <li>
            <a href={basePath + "/tokens.generated.css"} download>
              Variables CSS
            </a>
          </li>
          <li>
            <a href={basePath + "/tokens.generated.json"} download>
              Contrato JSON
            </a>
          </li>
        </ul>
        <DestinationList
          destinations={[
            {
              title: "Storybook",
              href: ecosystem ? "/storybook/" : storybook,
              description: ecosystem
                ? "Documentación de componentes en esta salida cuando el build de Storybook está disponible."
                : "Catálogo independiente en el equipo de desarrollo.",
            },
            {
              title: "Preview estática",
              href: preview + (ecosystem ? "" : "react/"),
              description: "Home React en la compilación local de la preview.",
            },
          ]}
        />
        <div className={styles.commands}>
          {[
            "npm install",
            "npm run dev",
            "npm run storybook",
            "npm run tokens:generate",
            "npm run tokens:watch",
            "npm run lint",
            "npm run typecheck",
            "npm run test",
            "npm run build",
            "npm run build-storybook",
            "npm run build:preview",
            "npm run build:ecosystem",
            "npm run preview -- --ecosystem",
            "npm run preview",
          ].map((command) => (
            <CommandCopy key={command} command={command} />
          ))}
        </div>
      </section>
    </main>
  );
}
