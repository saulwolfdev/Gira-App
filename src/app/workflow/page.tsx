import type { Metadata } from "next";
import styles from "./workflow.module.css";

export const metadata: Metadata = {
  title: "Workflow · GIRA",
  description: "Flujos de compra, entrega y administración de GIRA.",
};

const lab = "/design-lab/cliente.html?view=home&lab=1";

const phases = [
  {
    name: "Explorar y armar el pedido",
    steps: [
      {
        name: "Inicio",
        route: "/",
        status: "React",
        description: "Elegir zona o entrar al catálogo.",
        alternate:
          "Elegir una zona desde Inicio orienta la compra. La cobertura se valida con la dirección.",
      },
      {
        name: "Catálogo",
        route: "/productos/",
        status: "React",
        description: "Buscar una cerveza y abrir su detalle.",
        alternate:
          "Una búsqueda sin coincidencias conserva el campo para intentar con otra marca.",
      },
      {
        name: "Promociones",
        route: "/combos/?ofertas=1",
        status: "React",
        description: "Consultar packs con descuento.",
        alternate: "Ver todos los packs permite volver al catálogo de combos.",
      },
      {
        name: "Detalle y selección de pack",
        route: "/producto/brahma/",
        status: "React",
        description: "Elegir 3, 6 o 12 botellas de la misma marca.",
        alternate:
          "El pack agotado no admite compra. El stock se vuelve a revisar al agregar y en el carrito.",
      },
      {
        name: "Envases",
        route: "/producto/brahma/#envases",
        status: "React",
        description:
          "Indicar cuántos envases compatibles se entregan y revisar el cargo por faltantes.",
        alternate:
          "En una cerveza sin retornables esta selección no corresponde.",
      },
      {
        name: "Carrito",
        route: "/carrito/",
        status: "React",
        description: "Revisar packs, cantidades y envases antes de continuar.",
        alternate:
          "Si está vacío, el carrito ofrece volver a comprar. Ante un conflicto de stock hay que ajustar las cantidades.",
      },
    ],
  },
  {
    name: "Confirmar y pagar",
    steps: [
      {
        name: "Dirección y cobertura",
        route: "/design-lab/cliente.html?view=cart",
        status: "Simulador",
        description:
          "Continuar desde un carrito con productos, ingresar los datos y validar la dirección.",
        alternate:
          "Si la dirección está fuera de cobertura, corregir la localidad o volver al carrito. El pago queda bloqueado.",
      },
      {
        name: "Verificación de edad",
        route: lab,
        status: "Simulador",
        description:
          "Elegir «Confirmación de edad» en el Laboratorio UX, o confirmar la edad durante la compra.",
        alternate: "La compra exige confirmación de mayoría de edad.",
      },
      {
        name: "Pago y comprobante",
        route: lab,
        status: "Simulador",
        description:
          "Simular transferencia o, si está habilitado, efectivo. Para transferencia, adjuntar un comprobante.",
        alternate:
          "Un archivo inválido se puede reemplazar. Un comprobante recibido permanece pendiente de revisión.",
      },
      {
        name: "Validación administrativa",
        route: "/design-lab/admin.html",
        status: "Simulador",
        description:
          "Revisar la transferencia o confirmar el pedido en efectivo.",
        alternate:
          "Una transferencia rechazada permite reenviar el comprobante. El despacho requiere verificación.",
      },
      {
        name: "Confirmación",
        route: lab,
        status: "Simulador",
        description: "Consultar el número de pedido y abrir su seguimiento.",
        alternate:
          "Si falta el comprobante, el usuario puede volver al pago o cargarlo más tarde.",
      },
    ],
  },
  {
    name: "Recibir y gestionar el pedido",
    steps: [
      {
        name: "Seguimiento y entrega",
        route: lab,
        status: "Simulador",
        description:
          "Ver pago pendiente, preparación, salida y entrega. El efectivo se cobra contra entrega.",
        alternate:
          "El simulador permite explorar cancelación, devolución e incidencia de entrega.",
      },
      {
        name: "Historial y cuenta",
        route: "/design-lab/cliente.html?view=account",
        status: "Simulador",
        description:
          "Volver a pedidos anteriores y gestionar datos de perfil o direcciones.",
        alternate: "Sin pedidos, la cuenta indica que el historial está vacío.",
      },
      {
        name: "Administración",
        route: "/design-lab/admin.html",
        status: "Simulador",
        description: "Explorar pedidos, inventario, rutas y configuración.",
        alternate: "Esta entrada maneja datos de demostración en el navegador.",
      },
    ],
  },
] as const;

export default function WorkflowPage() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return (
    <main className={styles.workflow}>
      <p>
        <a href={basePath + "/dev-hub/"}>Developer Hub</a>
      </p>
      <h1>Workflow de compra</h1>
      <p>
        Recorré las etapas de cliente y administración. Las pantallas React y el
        simulador comparten el carrito dentro de la misma pestaña y origen.
      </p>
      <nav aria-label="Etapas del flujo">
        {phases.map((phase, index) => (
          <a key={phase.name} href={"#etapa-" + (index + 1)}>
            {phase.name}
          </a>
        ))}
      </nav>

      {phases.map((phase, index) => (
        <section key={phase.name} id={"etapa-" + (index + 1)}>
          <h2>{phase.name}</h2>
          <ol>
            {phase.steps.map((step) => (
              <li key={step.name}>
                <strong>{step.name}</strong>
                <small>{step.status}</small>
                <p>{step.description}</p>
                <details>
                  <summary>Alternativas y errores</summary>
                  <p>{step.alternate}</p>
                </details>
                <a href={basePath + step.route}>
                  Abrir {step.name.toLowerCase()}
                </a>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </main>
  );
}
