import tokens from "../../../design-system/tokens/semantic.json";
import type { ReactNode } from "react";
import { Icon, type IconName } from "../../components/ui/icon";
import { StoreCartLink } from "./store-controls";
import "../../styles/store.css";

const brand = tokens.identity["commercial-name"].$value;

type StoreSection = "home" | "products" | "offers" | "cart";

const destinations: {
  active: StoreSection | "account";
  icon: IconName;
  label: string;
  path: string;
}[] = [
  { active: "home", icon: "home", label: "Inicio", path: "/" },
  { active: "products", icon: "grid", label: "Productos", path: "/productos/" },
  { active: "offers", icon: "tag", label: "Combos", path: "/combos/" },
  {
    active: "account",
    icon: "user",
    label: "Cuenta",
    path: "/design-lab/cliente.html?view=account",
  },
];

export function StoreShell({
  basePath,
  active,
  title,
  children,
}: {
  basePath: string;
  active: StoreSection;
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="store">
      <header className="store-header">
        <div className="store-identity">
          {title ? (
            <>
              <a
                href={basePath + "/"}
                className="store-icon"
                aria-label="Volver al inicio"
              >
                <Icon name="back" />
              </a>
              <span className="store-header-title">{title}</span>
            </>
          ) : (
            <a
              href={basePath + "/"}
              className="store-logo"
              aria-label={brand + ", inicio"}
            >
              {brand.toLocaleLowerCase("es-AR")}
            </a>
          )}
        </div>
        <div className="store-header-actions">
          <a
            className="store-icon"
            href={basePath + "/productos/#buscar"}
            aria-label="Buscar productos"
          >
            <Icon name="search" />
          </a>
          <StoreCartLink
            href={basePath + "/carrito/"}
            active={active === "cart"}
          />
        </div>
      </header>
      <main className="store-main">{children}</main>
      <div className="store-dock">
        <nav aria-label="Navegación principal">
          {destinations.map((item) => (
            <a
              key={item.active}
              href={basePath + item.path}
              aria-current={item.active === active ? "page" : undefined}
            >
              <Icon name={item.icon} />
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
