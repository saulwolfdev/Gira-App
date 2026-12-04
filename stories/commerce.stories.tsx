import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Cart,
  Catalog,
  Combos,
  ProductDetail,
} from "../src/features/commerce/commerce-ui";
import { products } from "../src/features/commerce/catalog";
import { StoreShell } from "../src/features/home/store-shell";

const meta = {
  title: "GIRA/Compra",
  component: ProductDetail,
  args: { basePath: "", product: products[1] },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div id="app">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductDetail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SelectorDePacks: Story = {
  render: (args) => (
    <StoreShell active="products" basePath={args.basePath} title="Producto">
      <ProductDetail {...args} />
    </StoreShell>
  ),
};

export const SinStock: Story = {
  ...SelectorDePacks,
  args: { product: products[5] },
};

export const Catalogo: Story = {
  render: ({ basePath }) => (
    <StoreShell active="products" basePath={basePath} title="Productos">
      <Catalog basePath={basePath} />
    </StoreShell>
  ),
};

export const Packs: Story = {
  render: ({ basePath }) => (
    <StoreShell active="offers" basePath={basePath} title="Combos">
      <Combos basePath={basePath} />
    </StoreShell>
  ),
};

export const Carrito: Story = {
  render: ({ basePath }) => (
    <StoreShell active="cart" basePath={basePath} title="Carrito">
      <Cart basePath={basePath} />
    </StoreShell>
  ),
};
