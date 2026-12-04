import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import styles from "../hub.module.css";
import { ImageSystemSamples } from "../../lab/images/image-system-samples";

export const metadata: Metadata = {
  title: "Wolf Design System · GIRA",
  description: "Foundations, tokens, contratos y documentación de GIRA.",
  robots: { index: false, follow: false },
};

const documents = [
  {
    id: "foundations",
    label: "Foundations",
    files: [
      {
        label: "Fundamentos visuales",
        path: "design-system/foundations/README.md",
      },
      {
        label: "Imagery & Art Direction",
        path: "design-system/foundations/imagery.md",
      },
    ],
  },
  {
    id: "tokens",
    label: "Design Tokens",
    files: [
      {
        label: "Tokens primitivos",
        path: "design-system/tokens/primitives.json",
      },
      {
        label: "Tokens semánticos",
        path: "design-system/tokens/semantic.json",
      },
      {
        label: "Tokens de componente",
        path: "design-system/tokens/components.json",
      },
    ],
  },
  {
    id: "ui-library",
    label: "UI Library",
    files: [
      {
        label: "Contratos de componentes",
        path: "design-system/contracts/README.md",
      },
      { label: "Patrones", path: "design-system/patterns/README.md" },
    ],
  },
  {
    id: "documentation",
    label: "Documentación",
    files: [
      { label: "Quickstart", path: "QUICKSTART.md" },
      { label: "Guía de Visual Studio Code", path: "docs/vscode.md" },
      { label: "Arquitectura", path: "docs/arquitectura.md" },
      { label: "Publicación y rollback", path: "docs/deployment.md" },
      { label: "Gobernanza", path: "design-system/governance/README.md" },
      { label: "Referencias", path: "design-system/references/README.md" },
    ],
  },
];

export default async function DesignSystemPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  const sections = await Promise.all(
    documents.map(async (section) => ({
      ...section,
      files: await Promise.all(
        section.files.map(async (file) => ({
          ...file,
          content: (
            await readFile(join(process.cwd(), file.path), "utf8")
          ).trim(),
        })),
      ),
    })),
  );

  return (
    <main className={styles.page}>
      <a href={basePath + "/dev-hub/"}>← Developer Hub</a>
      <h1>Wolf Design System</h1>
      <p>
        Documentos y tokens del repositorio disponibles en esta compilación.
      </p>

      <ul>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={"#" + id}>{label}</a>
          </li>
        ))}
        <li>
          <a href="#image-system">Image System</a>
        </li>
      </ul>

      <ImageSystemSamples basePath={basePath} />

      {sections.map(({ id, label, files }) => (
        <section key={id} aria-labelledby={id}>
          <h2 id={id}>{label}</h2>
          {id === "tokens" && (
            <p>
              <a href={basePath + "/tokens.generated.css"}>Ver CSS generado</a>
            </p>
          )}
          {id === "ui-library" && (
            <ul>
              <li>
                <a href={basePath + "/lab/"}>Componentes en Design Lab</a>
              </li>
              <li>
                <a href="http://127.0.0.1:6006/?path=/story/gira-home--demo">
                  Home en Storybook local
                </a>
              </li>
              <li>
                <a href="http://127.0.0.1:6006/?path=/story/gira-producto-pack--disponible">
                  Tarjeta de producto en Storybook local
                </a>
              </li>
              <li>
                <a href="http://127.0.0.1:6006/?path=/story/gira-producto-imagen--hero">
                  Imagen de producto en Storybook local
                </a>
              </li>
            </ul>
          )}
          {files.map(({ label: documentLabel, path, content }) => (
            <details className={styles.document} key={path}>
              <summary>{documentLabel}</summary>
              <p>
                <code className={styles.url}>{path}</code>
              </p>
              <pre className={styles.source}>{content}</pre>
            </details>
          ))}
        </section>
      ))}
    </main>
  );
}
