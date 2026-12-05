"use client";

import { useSyncExternalStore } from "react";
import {
  deliveryZones,
  isPackSize,
  isActiveProduct,
  products,
  type PackSize,
  type Product,
} from "./catalog";

const CLIENT_KEY = "gira-client-v7";
const SHARED_KEY = "gira-shared-v7";
const LEGACY_KEY = "gira-demo-v5";
const CHANGE_EVENT = "gira-client-cart-change";

export interface CartLine {
  i: Product["id"];
  q: PackSize;
  count: number;
  envases: number;
}

interface ClientState {
  cart?: unknown[];
  scenario?: string;
  form?: { zone?: string };
  online?: boolean;
  stock?: Record<string, number>;
  deposit?: number;
}

function parseState(value: string | null): ClientState {
  try {
    const state = JSON.parse(value ?? "{}");
    return state && typeof state === "object" && !Array.isArray(state)
      ? state
      : {};
  } catch {
    return {};
  }
}

function snapshot() {
  try {
    return JSON.stringify([
      sessionStorage.getItem(CLIENT_KEY),
      localStorage.getItem(SHARED_KEY),
      localStorage.getItem(LEGACY_KEY),
    ]);
  } catch {
    return "[null,null,null]";
  }
}

const serverSnapshot = () => "[]";

function subscribe(callback: () => void) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", callback);
  window.addEventListener("pageshow", callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener("pageshow", callback);
  };
}

function parseCart(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((line) => {
    if (
      !line ||
      typeof line !== "object" ||
      !Number.isInteger(line.i) ||
      !products[line.i] ||
      !isActiveProduct(products[line.i]) ||
      !isPackSize(line.q) ||
      !Number.isSafeInteger(line.count) ||
      line.count < 1
    )
      return [];

    const envases = Number.isSafeInteger(line.envases) ? line.envases : 0;
    return [
      {
        i: line.i,
        q: line.q,
        count: line.count,
        envases: Math.max(0, Math.min(line.q * line.count, envases)),
      },
    ];
  });
}

function readCommerceState(value: string) {
  const [current, shared, legacy] = JSON.parse(value);
  const client = parseState(current ?? legacy);
  const common =
    shared === null || shared === undefined
      ? parseState(legacy)
      : parseState(shared);
  return {
    client,
    cart: parseCart(client.cart),
    scenario: client.scenario ?? "normal",
    online: common.online !== false,
    stock: common.stock ?? {},
    deposit:
      typeof common.deposit === "number" && common.deposit >= 0
        ? common.deposit
        : 2000,
    zone: typeof client.form?.zone === "string" ? client.form.zone : "",
  };
}

export function useCommerceState() {
  const view = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  return { ...readCommerceState(view), ready: view !== serverSnapshot() };
}

type CommerceState = ReturnType<typeof readCommerceState>;

export function stockFor(product: Product, state: CommerceState) {
  const stored = state.stock[product.id];
  return Number.isFinite(stored) && stored >= 0 ? stored : product.stock;
}

export function numberInCart(product: Product, cart: CartLine[]) {
  return cart.reduce(
    (sum, line) => sum + (line.i === product.id ? line.q * line.count : 0),
    0,
  );
}

export function shopIsOpen(state: CommerceState) {
  return state.online && state.scenario !== "closed";
}

function persist(client: ClientState, changes: object) {
  try {
    // Preserve fields belonging to the HTML checkout; invalidate results affected by changes.
    sessionStorage.setItem(
      CLIENT_KEY,
      JSON.stringify({
        ...client,
        ...changes,
        coverageOK: false,
        proof: "",
      }),
    );
    window.dispatchEvent(new Event(CHANGE_EVENT));
    return true;
  } catch {
    return false;
  }
}

export function setDeliveryZone(zone: string) {
  if (!deliveryZones.some((entry) => entry === zone)) return false;
  const { client } = readCommerceState(snapshot());
  return persist(client, {
    form: {
      name: "",
      phone: "",
      address: "",
      note: "",
      adult: false,
      ...client.form,
      zone,
    },
  });
}

export function addPack(product: Product, size: PackSize, envases: number) {
  if (!isActiveProduct(product)) return "Este producto salió del catálogo.";
  const state = readCommerceState(snapshot());
  if (!shopIsOpen(state)) return "El local está cerrado.";
  if (
    state.scenario === "stock" ||
    numberInCart(product, state.cart) + size > stockFor(product, state)
  ) {
    return "No hay stock para agregar ese pack.";
  }
  const returns = product.exchange ? Math.max(0, Math.min(size, envases)) : 0;
  const existing = state.cart.find(
    (line) => line.i === product.id && line.q === size,
  );
  if (existing) {
    existing.count++;
    existing.envases += returns;
  } else {
    state.cart.push({ i: product.id, q: size, count: 1, envases: returns });
  }
  return persist(state.client, { cart: state.cart })
    ? ""
    : "No pudimos guardar tu carrito en este navegador.";
}

export function updateCartLine(
  index: number,
  change: "add" | "subtract" | "remove" | "return" | "unreturn",
) {
  const state = readCommerceState(snapshot());
  const line = state.cart[index];
  if (!line) return "Este pack ya no está en el carrito.";
  const product = products[line.i];
  if (change === "add") {
    if (!shopIsOpen(state)) return "El local está cerrado.";
    if (
      state.scenario === "stock" ||
      numberInCart(product, state.cart) + line.q > stockFor(product, state)
    ) {
      return "No hay stock para agregar otro pack.";
    }
    line.count++;
  }
  if (change === "subtract") line.count--;
  if (change === "return" && product.exchange) line.envases++;
  if (change === "unreturn" && product.exchange) line.envases--;
  if (change === "remove" || line.count === 0) state.cart.splice(index, 1);
  else line.envases = Math.max(0, Math.min(line.q * line.count, line.envases));

  return persist(state.client, { cart: state.cart })
    ? ""
    : "No pudimos guardar tu carrito en este navegador.";
}
