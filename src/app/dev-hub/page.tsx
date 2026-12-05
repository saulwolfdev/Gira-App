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

const destinations = [
  ["/", "Aplicación React", "Tienda de GIRA."],
  ["/admin/", "Administración", "Operaciones simuladas."],
  ["/mock/", "HTML Mock", "Prototipo navegable."],
  ["/lab/", "Design Lab", "Exploraciones React e Image Lab."],
  ["/studio/", "Brand Studio", "Composición y exportación de campañas."],
  ["/design-system/", "Design System", "Fundamentos y componentes."],
  ["/storybook/", "Storybook", "Componentes, variantes y estados."],
  ["/workflow/", "Workflow", "Mapa de compra, entrega y operaciones."],
  ["/dev-hub/", "Developer Hub", "Accesos y comandos."],
] as const;

export default function DeveloperHubPage() {
  return (
    <main className={styles.page}>
      <h1>Developer Hub</h1>
      <section aria-labelledby="hub-public">
        <h2 id="hub-public">Entornos públicos</h2>
        <DestinationList
          destinations={destinations.map(([route, title, description]) => ({
            title,
            description,
            href: "https://gira-app.netlify.app" + route,
          }))}
        />
      </section>
      <section aria-labelledby="hub-local">
        <h2 id="hub-local">Entornos locales</h2>
        <DestinationList
          destinations={[
            {
              title: "Aplicación React",
              href: "http://localhost:3000/",
              description: "Servidor de desarrollo.",
            },
            {
              title: "Storybook",
              href: "http://localhost:6006/",
              description: "Desarrollo de componentes.",
            },
            {
              title: "Ecosistema",
              href: "http://127.0.0.1:4173/",
              description: "Exportación estática completa.",
            },
          ]}
        />
      </section>
      <section aria-labelledby="hub-external">
        <h2 id="hub-external">Servicios</h2>
        <DestinationList
          destinations={[
            {
              title: "GitHub",
              href: "https://github.com/saulwolfdev/Gira-App",
              description: "Repositorio fuente.",
            },
            {
              title: "Netlify",
              href: "https://app.netlify.com/projects/gira-app/deploys",
              description: "Historial de despliegues.",
            },
            {
              title: "Canva",
              href: "https://www.canva.com/folder/FAHcyBhzPew",
              description: "Carpeta GIRA-BRAND.",
            },
          ]}
        />
      </section>
      <details>
        <summary>Comandos y rutas secundarias</summary>
        <CommandCopy command="npm run dev:all" />
        <CommandCopy command="npm run build:ecosystem" />
        <CommandCopy command="npm run preview -- --ecosystem" />
        <ul>
          <li>
            <a
              href={(process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/lab/images/"}
            >
              Image Lab
            </a>
          </li>
          <li>
            <a
              href={
                (process.env.NEXT_PUBLIC_BASE_PATH ?? "") +
                "/dev-hub/design-system/"
              }
            >
              Documentación React del Design System
            </a>
          </li>
        </ul>
      </details>
    </main>
  );
}
