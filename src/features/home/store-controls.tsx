"use client";

import { useRef, useState } from "react";
import { Icon } from "../../components/ui/icon";
import { deliveryZones } from "../commerce/catalog";
import { setDeliveryZone, useCommerceState } from "../commerce/cart-state";

export function StoreCartLink({
  href,
  active,
}: {
  href: string;
  active: boolean;
}) {
  const { cart } = useCommerceState();
  const count = cart.reduce((total, item) => total + item.count, 0);
  return (
    <a
      className="store-icon"
      href={href}
      aria-current={active ? "page" : undefined}
      aria-label={
        count
          ? "Carrito, " + count + (count === 1 ? " pack" : " packs")
          : "Carrito"
      }
    >
      <Icon name="cart" />
      {count > 0 && (
        <span className="store-cart-count" aria-hidden="true">
          {count}
        </span>
      )}
    </a>
  );
}

export function LocationSelector() {
  const { zone } = useCommerceState();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState(false);

  function open() {
    setSelected(zone);
    setError(false);
    dialog.current?.showModal();
  }

  return (
    <>
      <button
        type="button"
        className="store-location"
        onClick={open}
        ref={trigger}
        aria-haspopup="dialog"
      >
        <Icon name="pin" />
        <span>
          Entregamos en <strong>{zone || "Elegí tu zona"}</strong>
        </span>
        <Icon name="chevron" />
      </button>
      <dialog
        className="store-location-dialog"
        ref={dialog}
        aria-labelledby="store-location-title"
        onClose={() => trigger.current?.focus()}
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (setDeliveryZone(selected)) dialog.current?.close();
            else setError(true);
          }}
        >
          <div className="store-dialog-heading">
            <h2 id="store-location-title">¿Dónde entregamos?</h2>
            <button
              type="button"
              className="store-icon"
              aria-label="Cerrar"
              onClick={() => dialog.current?.close()}
            >
              <Icon name="close" />
            </button>
          </div>
          <label htmlFor="store-zone">Zona de entrega</label>
          <select
            id="store-zone"
            value={selected}
            required
            onChange={(event) => {
              setSelected(event.target.value);
              setError(false);
            }}
          >
            <option value="">Seleccioná tu zona</option>
            {deliveryZones.map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <p>
            Confirmamos la cobertura con tu dirección al finalizar el pedido.
          </p>
          {error && (
            <p role="alert">No se pudo guardar la zona. Volvé a intentar.</p>
          )}
          <button type="submit" className="store-primary">
            Guardar zona
          </button>
        </form>
      </dialog>
    </>
  );
}
