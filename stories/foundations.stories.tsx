import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import "./foundations.css";

const palette = [
  ["Lienzo", "--color-commerce-canvas"],
  ["Superficie", "--color-commerce-surface"],
  ["Superficie elevada", "--color-commerce-raised"],
  ["Lima", "--color-accent"],
  ["Selección", "--color-commerce-subtle"],
  ["Texto", "--color-commerce-text"],
  ["Texto secundario", "--color-commerce-secondary"],
  ["Texto atenuado", "--color-commerce-muted"],
  ["Éxito", "--color-success"],
  ["Atención", "--color-warning"],
  ["Error", "--color-error"],
  ["Información", "--color-information"],
  ["Datos · serie 1", "--color-data-cyan"],
  ["Datos · serie 2", "--color-data-violet"],
] as const;

const typeScale = [
  ["Display XL", "display-xl", "Que la noche siga"],
  ["Display", "display", "Brahma Chopp"],
  ["H1", "h1", "Productos"],
  ["H2", "h2", "Packs para compartir"],
  ["H3", "h3", "Delivery nocturno"],
  ["Body", "body", "Elegí el tamaño de tu pack."],
  ["Body Small", "body-small", "Consultá la cobertura para tu dirección."],
  ["Label", "label", "Envases retornables"],
  ["Caption", "caption", "Disponibilidad de demostración"],
] as const;

function Palette() {
  return (
    <>
      <h2>Color comercial</h2>
      <ul className="foundations-samples">
        {palette.map(([label, token]) => (
          <li key={token}>
            <div
              className="foundations-swatch"
              style={{ backgroundColor: `var(${token})` }}
              aria-hidden="true"
            />
            <strong>{label}</strong>
            <small>{token}</small>
          </li>
        ))}
      </ul>
    </>
  );
}

function Typography() {
  const [proposal, setProposal] = useState(false);
  return (
    <>
      <h2>Escala tipográfica</h2>
      <button
        type="button"
        className="foundations-toggle"
        aria-pressed={proposal}
        onClick={() => setProposal((previous) => !previous)}
      >
        Ver propuesta Barlow Condensed y Roboto
      </button>
      <dl className="foundations-type">
        {typeScale.map(([label, token, sample], index) => (
          <div key={token}>
            <dt>{label}</dt>
            <dd
              style={{
                fontFamily: proposal
                  ? index < 5
                    ? "var(--font-studio-display)"
                    : "var(--font-studio-body)"
                  : "var(--font-body)",
                fontSize: `var(--type-${token})`,
                fontStyle: index < 2 ? "italic" : "normal",
                fontWeight: index < 5 ? "var(--type-display-weight)" : "normal",
              }}
            >
              {sample}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
}

const surfaces = [
  ["Superficie", "surface"],
  ["Selección", "selected"],
  ["Acción", "action"],
  ["Halo ambiental", "ambient"],
  ["Halo de producto", "product"],
] as const;

function Surfaces() {
  return (
    <>
      <h2>Superficies y efectos</h2>
      <ul className="foundations-samples">
        {surfaces.map(([label, token]) => (
          <li key={token}>
            <div
              className="foundations-swatch foundations-swatch--gradient"
              style={{ backgroundImage: `var(--gradient-commerce-${token})` }}
              aria-hidden="true"
            />
            <strong>{label}</strong>
          </li>
        ))}
      </ul>
    </>
  );
}

function Rhythm() {
  const [selected, setSelected] = useState(false);

  return (
    <>
      <h2>Espaciado, radio y movimiento</h2>
      <ul className="foundations-spacing">
        {[2, 4, 6, 8, 12, 16, 24, 32, 48, 64].map((size) => (
          <li key={size}>
            <span
              aria-hidden="true"
              style={{ width: `var(--space-${size})` }}
            />
            {size} px
          </li>
        ))}
      </ul>
      <ul className="foundations-samples">
        {[8, 12, 16, 20, 24, 32, "full"].map((size) => (
          <li key={size}>
            <div
              className="foundations-swatch foundations-swatch--radius"
              style={{ borderRadius: `var(--radius-${size})` }}
              aria-hidden="true"
            />
            <strong>{size === "full" ? "Full" : size + " px"}</strong>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="foundations-toggle"
        aria-pressed={selected}
        onClick={() => setSelected((previous) => !previous)}
      >
        Cambiar selección
      </button>
    </>
  );
}

const exhibits = {
  Color: Palette,
  Tipografía: Typography,
  Superficies: Surfaces,
  Ritmo: Rhythm,
};

function FoundationsGallery({ section }: { section: keyof typeof exhibits }) {
  const Exhibit = exhibits[section];

  return (
    <div className="foundations-gallery">
      <Exhibit />
    </div>
  );
}

const meta = {
  title: "GIRA/Foundations/Comercio",
  component: FoundationsGallery,
  argTypes: {
    section: {
      control: "select",
      options: Object.keys(exhibits),
    },
  },
} satisfies Meta<typeof FoundationsGallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Color: Story = { args: { section: "Color" } };
export const Tipografia: Story = { args: { section: "Tipografía" } };
export const Efectos: Story = { args: { section: "Superficies" } };
export const RitmoYMovimiento: Story = { args: { section: "Ritmo" } };
