"use client";

import { useRef, useState } from "react";
import styles from "./hub.module.css";

export function CommandCopy({ command }: { command: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState("");

  async function copyCommand() {
    try {
      if (!navigator.clipboard) throw new Error("Portapapeles no disponible");
      await navigator.clipboard.writeText(command);
      setMessage("Comando copiado.");
    } catch {
      input.current?.focus();
      input.current?.select();
      setMessage(
        "Comando seleccionado. Copialo con el teclado o el menú de selección.",
      );
    }
  }

  return (
    <div>
      <div className={styles.copyRow}>
        <input
          ref={input}
          className={styles.command}
          aria-label={"Comando " + command}
          value={command}
          readOnly
        />
        <button
          className={styles.copyButton}
          type="button"
          aria-label={"Copiar " + command}
          onClick={copyCommand}
        >
          Copiar
        </button>
      </div>
      <p className={styles.status} role="status">
        {message}
      </p>
    </div>
  );
}
