"use client";

import type { ReactNode } from "react";
import { Icon, type IconName } from "../../components/ui/icon";

const tabs: { view: string; icon: IconName; label: string }[] = [
  { view: "home", icon: "home", label: "Inicio" },
  { view: "catalog", icon: "grid", label: "Productos" },
  { view: "offers", icon: "tag", label: "Promos" },
  { view: "cart", icon: "cart", label: "Carrito" },
  { view: "account", icon: "user", label: "Cuenta" },
];

export function HomeNavigation({
  basePath,
  children,
}: {
  basePath: string;
  children: ReactNode;
}) {
  const clientUrl = basePath + "/design-lab/cliente.html";
  const labUrl = clientUrl + "?view=home&lab=1";

  function goBack() {
    if (
      document.referrer &&
      new URL(document.referrer).origin === window.location.origin
    ) {
      window.history.back();
    }
  }

  return (
    <>
      <header>
        <button
          type="button"
          className="icon"
          aria-label="Volver"
          onClick={goBack}
        >
          <Icon name="back" />
        </button>
        <div className="logo">Gira</div>
        <a className="icon" aria-label="Opciones de prueba" href={labUrl}>
          <Icon name="menu" />
        </a>
      </header>
      {children}
      <div className="dock">
        <nav aria-label="Navegación principal">
          {tabs.map(({ view, icon, label }) => (
            <a
              key={view}
              href={
                view === "home" ? basePath + "/" : clientUrl + "?view=" + view
              }
              aria-current={view === "home" ? "page" : undefined}
            >
              <Icon name={icon} />
              {label}
            </a>
          ))}
        </nav>
        <div className="lab">
          <a href={labUrl}>⚙ Laboratorio UX</a>
          <a
            className="link tiny"
            href={basePath + "/design-lab/admin.html"}
            target="_blank"
            rel="noopener"
          >
            Admin demo ↗
          </a>
          <a href={clientUrl + "?view=home&layout=toggle"}>Carrito: abajo ↔</a>
        </div>
      </div>
    </>
  );
}
