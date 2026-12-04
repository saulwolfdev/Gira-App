"use client";

import { useId, useState, useSyncExternalStore } from "react";

import { Icon } from "../../components/ui/icon";
import {
  ProductImage,
  type ProductImageContext,
} from "../../components/ui/product-image";

import {
  formatPrice,
  isPackSize,
  packPrice,
  packSizes,
  productHref,
  products,
  type PackSize,
  type Product,
} from "./catalog";
import {
  addPack,
  numberInCart,
  shopIsOpen,
  stockFor,
  updateCartLine,
  useCommerceState,
} from "./cart-state";
import "./commerce.css";

function subscribeToLocation(listener: () => void) {
  window.addEventListener("popstate", listener);
  return () => window.removeEventListener("popstate", listener);
}

function useQuery() {
  const search = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.search,
    () => "",
  );
  return new URLSearchParams(search);
}

export function CommerceArtwork({
  product,
  basePath,
  context = "card",
}: {
  product: Product;
  basePath: string;
  context?: ProductImageContext;
}) {
  return (
    <ProductImage
      product={product.slug}
      context={context}
      basePath={basePath}
      alt=""
    />
  );
}

function Price({ children }: { children: number }) {
  return <strong className="commerce-price">{formatPrice(children)}</strong>;
}

function Stepper({
  label,
  value,
  onLess,
  onMore,
  minimum = 0,
  maximum,
}: {
  label: string;
  value: number;
  onLess: () => void;
  onMore: () => void;
  minimum?: number;
  maximum?: number;
}) {
  return (
    <div className="commerce-stepper" role="group" aria-label={label}>
      <button
        type="button"
        aria-label={"Restar " + label}
        disabled={value <= minimum}
        onClick={onLess}
      >
        −
      </button>
      <output>{value}</output>
      <button
        type="button"
        aria-label={"Sumar " + label}
        disabled={maximum !== undefined && value >= maximum}
        onClick={onMore}
      >
        +
      </button>
    </div>
  );
}

function Stock({ available }: { available: boolean }) {
  return (
    <span
      className={"commerce-stock" + (available ? "" : " commerce-stock-empty")}
    >
      {available ? "En stock" : "Sin stock"}
    </span>
  );
}

export function Catalog({ basePath }: { basePath: string }) {
  const state = useCommerceState();
  const [search, setSearch] = useState("");
  const normalize = (value: string) => value.trim().toLocaleLowerCase("es-AR");
  const selection = products.filter((product) =>
    normalize(product.name).includes(normalize(search)),
  );

  return (
    <section className="commerce-screen">
      <div className="commerce-filters">
        <a href={basePath + "/productos/"} aria-current="page">
          Cervezas
        </a>
        <a href={basePath + "/combos/"}>Combos</a>
      </div>
      <label className="commerce-search">
        <span>Buscar cerveza</span>
        <input
          id="buscar"
          type="search"
          placeholder="Por marca"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </label>
      <div className="commerce-section-title">
        <h1>Cervezas</h1>
        <span aria-live="polite">
          {selection.length} {selection.length === 1 ? "producto" : "productos"}
        </span>
      </div>
      {selection.length === 0 && (
        <p className="commerce-empty">
          No encontramos cervezas con ese nombre.
        </p>
      )}
      <ul className="commerce-catalog">
        {selection.map((product) => (
          <li key={product.id}>
            <a
              className="commerce-card"
              href={productHref(basePath, product.slug)}
            >
              <div className="commerce-card-art">
                <CommerceArtwork product={product} basePath={basePath} />
              </div>
              <div className="commerce-card-info">
                <h3>{product.name}</h3>
                <p>Pack x3 · 1 litro</p>
                <Stock
                  available={
                    state.scenario !== "stock" && stockFor(product, state) >= 3
                  }
                />
                <Price>{packPrice(product, 3)}</Price>
                <span className="commerce-card-link">
                  Elegir pack <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

const combos: { product: Product; size: PackSize }[] = [
  { product: products[1], size: 6 },
  { product: products[0], size: 3 },
  { product: products[1], size: 12 },
  { product: products[4], size: 3 },
  { product: products[0], size: 6 },
];

export function Combos({ basePath }: { basePath: string }) {
  const offers = useQuery().get("ofertas") === "1";
  const state = useCommerceState();
  const selection = offers
    ? combos.filter(
        ({ product, size }) => packPrice(product, size) < product.price * size,
      )
    : combos;

  return (
    <section className="commerce-screen">
      <h1>Packs de cerveza</h1>
      <p className="commerce-intro">
        Packs de la misma cerveza para compartir.
      </p>
      <div className="commerce-filters">
        <a
          href={basePath + "/combos/"}
          aria-current={!offers ? "page" : undefined}
        >
          Todos
        </a>
        <a
          href={basePath + "/combos/?ofertas=1"}
          aria-current={offers ? "page" : undefined}
        >
          Ofertas
        </a>
      </div>
      <ul className="commerce-combos">
        {selection.map(({ product, size }) => (
          <li key={product.slug + size}>
            <a
              className="commerce-combo"
              href={productHref(basePath, product.slug, size)}
            >
              <div className="commerce-combo-art" aria-hidden="true">
                {[0, 1, 2].map((offset) => (
                  <div key={offset}>
                    <CommerceArtwork
                      product={product}
                      basePath={basePath}
                      context={offers ? "promotional" : "pack"}
                    />
                  </div>
                ))}
              </div>
              <div className="commerce-card-info">
                <h2>
                  {product.name} x{size}
                </h2>
                <p>{size} botellas de 1 litro</p>
                <Stock
                  available={
                    state.scenario !== "stock" &&
                    stockFor(product, state) >= size
                  }
                />
                <Price>{packPrice(product, size)}</Price>
              </div>
              <span className="commerce-circle" aria-hidden="true">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PackSelector({
  basePath,
  product,
  value,
  select,
  available,
  variant = "visual",
}: {
  basePath: string;
  product: Product;
  value: PackSize;
  select: (size: PackSize) => void;
  available: number;
  variant?: "visual" | "compact";
}) {
  const groupName = useId();

  return (
    <fieldset className="commerce-packs">
      <legend>Elegí tu pack</legend>
      <div>
        {packSizes.map((size) => {
          const price = packPrice(product, size);
          const outOfStock = available < size;
          return (
            <label key={size}>
              <input
                type="radio"
                name={groupName}
                value={size}
                checked={size === value}
                disabled={outOfStock}
                onChange={() => select(size)}
              />
              <span className="commerce-pack-card">
                {variant === "visual" && (
                  <span
                    className="commerce-pack-art"
                    data-volume={size}
                    aria-hidden="true"
                  >
                    {size > 3 && (
                      <CommerceArtwork
                        product={product}
                        basePath={basePath}
                        context="pack"
                      />
                    )}
                    <CommerceArtwork
                      product={product}
                      basePath={basePath}
                      context="pack"
                    />
                  </span>
                )}
                <b>x{size}</b>
                <small>{formatPrice(price)}</small>
                {outOfStock ? (
                  <small>Sin stock</small>
                ) : (
                  price < product.price * size && (
                    <small className="commerce-pack-offer">Con descuento</small>
                  )
                )}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function ContainerSelector({
  count,
  value,
  deposit,
  onChange,
}: {
  count: PackSize;
  value: number;
  deposit: number;
  onChange: (value: number) => void;
}) {
  const groupName = useId();
  const mode = value === 0 ? "none" : value === count ? "all" : "some";
  const choices = [
    { id: "all", label: "Tengo todos", value: count },
    { id: "some", label: "Tengo algunos", value: 1 },
    { id: "none", label: "No tengo envases", value: 0 },
  ] as const;

  return (
    <fieldset className="commerce-packs commerce-containers" id="envases">
      <legend>Envases retornables</legend>
      <div>
        {choices.map((choice) => (
          <label key={choice.id}>
            <input
              type="radio"
              name={groupName}
              checked={mode === choice.id}
              onChange={() => onChange(choice.value)}
            />
            <span className="commerce-pack-card">{choice.label}</span>
          </label>
        ))}
      </div>
      {mode === "some" && (
        <Stepper
          label="envases compatibles"
          value={value}
          minimum={1}
          maximum={count - 1}
          onLess={() => onChange(value - 1)}
          onMore={() => onChange(value + 1)}
        />
      )}
      <p aria-live="polite">
        Traés {value} de {count} envases compatibles. Cargo por faltantes{" "}
        <strong>{formatPrice((count - value) * deposit)}</strong>
      </p>
    </fieldset>
  );
}

export function ProductDetail({
  basePath,
  product,
}: {
  basePath: string;
  product: Product;
}) {
  const fromQuery = Number(useQuery().get("pack"));
  const [choice, setChoice] = useState<PackSize>();
  const size = choice ?? (isPackSize(fromQuery) ? fromQuery : 3);
  const [returns, setReturns] = useState(0);
  const [error, setError] = useState("");
  const state = useCommerceState();
  const stock =
    state.scenario === "stock"
      ? 0
      : Math.max(
          0,
          stockFor(product, state) - numberInCart(product, state.cart),
        );
  const open = shopIsOpen(state);

  function choosePack(next: PackSize) {
    setChoice(next);
    setReturns(0);
    setError("");
  }

  function addSelection() {
    const problem = addPack(product, size, returns);
    setError(problem);
    if (!problem) window.location.assign(basePath + "/carrito/");
  }

  return (
    <section className="commerce-screen">
      <div className="commerce-detail-hero">
        <div className="commerce-detail-copy">
          <span className="commerce-badge">Pack</span>
          <h1>
            {product.name}
            <br />
            <span>
              Pack <em>x{size}</em>
            </span>
          </h1>
          <p>{size} botellas de 1 litro</p>
          <Price>{packPrice(product, size)}</Price>
        </div>
        <div className="commerce-detail-art">
          <CommerceArtwork
            product={product}
            basePath={basePath}
            context="detail"
          />
        </div>
      </div>
      <PackSelector
        basePath={basePath}
        product={product}
        value={size}
        select={choosePack}
        available={stock}
      />
      {product.exchange && (
        <ContainerSelector
          count={size}
          value={returns}
          deposit={state.deposit}
          onChange={setReturns}
        />
      )}
      {(!open || stock < size || error) && (
        <p className="commerce-error" role="alert">
          {error ||
            (!open
              ? "El local está cerrado."
              : "No hay stock para el pack seleccionado.")}
        </p>
      )}
      <button
        type="button"
        className="commerce-action"
        disabled={!state.ready || !open || stock < size}
        onClick={addSelection}
      >
        <Icon name="cart" /> Agregar al carrito
      </button>
      <aside className="commerce-delivery">
        <strong>Delivery nocturno</strong>
        <span>De 00:00 a 04:00 · cobertura a validar</span>
      </aside>
    </section>
  );
}

export function Cart({ basePath }: { basePath: string }) {
  const state = useCommerceState();
  const [error, setError] = useState("");
  const productSubtotal = state.cart.reduce(
    (sum, line) => sum + packPrice(products[line.i], line.q) * line.count,
    0,
  );
  const returnSubtotal = state.cart.reduce((sum, line) => {
    return (
      sum +
      (products[line.i].exchange
        ? (line.count * line.q - line.envases) * state.deposit
        : 0)
    );
  }, 0);
  const open = shopIsOpen(state);
  const stockValid =
    state.scenario !== "stock" &&
    products.every(
      (product) =>
        numberInCart(product, state.cart) <= stockFor(product, state),
    );

  if (!state.ready)
    return (
      <p className="commerce-empty" role="status">
        Cargando carrito…
      </p>
    );
  if (!state.cart.length)
    return (
      <section className="commerce-empty">
        <h1>Tu carrito está vacío</h1>
        <p>Elegí un pack para empezar.</p>
        <a className="commerce-action" href={basePath + "/combos/"}>
          Explorar combos
        </a>
      </section>
    );

  return (
    <section className="commerce-screen">
      <h1>Mi carrito</h1>
      <ul className="commerce-cart">
        {state.cart.map((line, index) => {
          const product = products[line.i];
          const missing = line.q * line.count - line.envases;
          const action = (change: Parameters<typeof updateCartLine>[1]) =>
            setError(updateCartLine(index, change));
          return (
            <li key={line.i + "/" + line.q + "/" + index}>
              <div className="commerce-cart-row">
                <div className="commerce-cart-art">
                  <CommerceArtwork
                    product={product}
                    basePath={basePath}
                    context="cart"
                  />
                </div>
                <div>
                  <h2>{product.name}</h2>
                  <p>Pack x{line.q}</p>
                  <Price>{packPrice(product, line.q) * line.count}</Price>
                </div>
                <button
                  type="button"
                  className="commerce-remove"
                  onClick={() => action("remove")}
                >
                  Quitar
                </button>
              </div>
              <div className="commerce-quantity-line">
                <span>Packs</span>
                <Stepper
                  label={"packs de " + product.name}
                  value={line.count}
                  onLess={() => action("subtract")}
                  onMore={() => action("add")}
                />
              </div>
              {product.exchange && (
                <div className="commerce-quantity-line">
                  <span>
                    Envases compatibles
                    <small>
                      {missing} faltantes ·{" "}
                      {formatPrice(missing * state.deposit)}
                    </small>
                  </span>
                  <Stepper
                    label={"envases de " + product.name}
                    value={line.envases}
                    maximum={line.q * line.count}
                    onLess={() => action("unreturn")}
                    onMore={() => action("return")}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <dl className="commerce-summary">
        <div>
          <dt>Productos</dt>
          <dd>{formatPrice(productSubtotal)}</dd>
        </div>
        <div>
          <dt>Envases faltantes</dt>
          <dd>{formatPrice(returnSubtotal)}</dd>
        </div>
        <div>
          <dt>Envío</dt>
          <dd>A validar</dd>
        </div>
        <div>
          <dt>Subtotal</dt>
          <dd>
            <Price>{productSubtotal + returnSubtotal}</Price>
          </dd>
        </div>
      </dl>
      {(error || !open || !stockValid) && (
        <p role="alert" className="commerce-error">
          {error ||
            (!open
              ? "El local está cerrado."
              : "Revisá las cantidades. No hay stock para completar todos los packs.")}
        </p>
      )}
      {open && stockValid ? (
        <a
          className="commerce-action"
          href={basePath + "/design-lab/cliente.html?view=cart"}
        >
          Continuar al checkout de prueba
        </a>
      ) : (
        <button type="button" disabled className="commerce-action">
          Continuar al checkout de prueba
        </button>
      )}
    </section>
  );
}
