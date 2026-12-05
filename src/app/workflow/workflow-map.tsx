"use client";

import { useRef, useState } from "react";
import styles from "./workflow.module.css";

type Step = {
  name: string;
  route: string;
  status: string;
  description: string;
  alternate: string;
};
type Phase = { name: string; steps: readonly Step[] };

export function WorkflowMap({
  phases,
  basePath,
}: {
  phases: readonly Phase[];
  basePath: string;
}) {
  const [filter, setFilter] = useState("all");
  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState<{
    step: Step;
    alternate: boolean;
  }>();
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; left: number; top: number }>(
    null,
  );
  const visible = phases.filter(
    (phase) => filter === "all" || phase.name === filter,
  );
  const fit = () => {
    setScale(
      Math.max(0.28, Math.min(1, (viewport.current?.clientWidth ?? 840) / 840)),
    );
    viewport.current?.scrollTo(0, 0);
  };
  return (
    <>
      <div className={styles.controls}>
        <label>
          Etapa{" "}
          <select
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value);
              setSelected(undefined);
            }}
          >
            <option value="all">Todas</option>
            {phases.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button
          type="button"
          aria-label="Alejar"
          onClick={() => setScale(Math.max(0.28, scale - 0.15))}
        >
          −
        </button>
        <button
          type="button"
          aria-label="Acercar"
          onClick={() => setScale(Math.min(1.6, scale + 0.15))}
        >
          +
        </button>
        <button type="button" onClick={fit}>
          Ajustar vista
        </button>
      </div>
      <p>● Flujo principal · ◇ Escenario alternativo</p>
      <div
        className={styles.viewport}
        ref={viewport}
        tabIndex={0}
        role="region"
        aria-label="Mapa desplazable del pedido"
        onPointerDown={(event) => {
          if (
            event.pointerType !== "mouse" ||
            event.button !== 0 ||
            (event.target as HTMLElement).closest("button")
          )
            return;
          const el = event.currentTarget;
          drag.current = {
            x: event.clientX,
            y: event.clientY,
            left: el.scrollLeft,
            top: el.scrollTop,
          };
          el.setPointerCapture(event.pointerId);
        }}
        onLostPointerCapture={() => {
          drag.current = null;
        }}
        onPointerMove={(event) => {
          const origin = drag.current;
          if (origin)
            event.currentTarget.scrollTo(
              origin.left + origin.x - event.clientX,
              origin.top + origin.y - event.clientY,
            );
        }}
      >
        <div className={styles.graph} style={{ zoom: scale }}>
          {visible.map((phase) => (
            <section key={phase.name} id={phase.name}>
              <h2>{phase.name}</h2>
              {phase.steps.map((step) => (
                <div className={styles.graphRow} key={step.name}>
                  <button
                    aria-pressed={
                      selected?.step === step && !selected.alternate
                    }
                    onClick={() => setSelected({ step, alternate: false })}
                  >
                    ● {step.name}
                  </button>
                  <span aria-hidden="true">╌╌→</span>
                  <button
                    aria-pressed={selected?.step === step && selected.alternate}
                    onClick={() => setSelected({ step, alternate: true })}
                  >
                    ◇ Alternativa
                  </button>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <nav className={styles.controls} aria-label="Minimapa">
        {visible.map((phase) => (
          <button
            key={phase.name}
            type="button"
            onClick={() => {
              const el = viewport.current;
              const section = document.getElementById(phase.name);
              if (el && section)
                el.scrollTop +=
                  section.getBoundingClientRect().top -
                  el.getBoundingClientRect().top;
            }}
          >
            {phase.name}
          </button>
        ))}
      </nav>
      <aside aria-live="polite">
        {selected ? (
          <>
            <h2>
              {selected.step.name} · {selected.step.status}
            </h2>
            <p>
              {selected.alternate
                ? selected.step.alternate
                : selected.step.description}
            </p>
            <a href={basePath + selected.step.route}>Abrir pantalla</a>
          </>
        ) : (
          <p>Elegí un nodo para ver sus detalles.</p>
        )}
      </aside>
    </>
  );
}
