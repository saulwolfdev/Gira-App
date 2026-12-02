import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductImage } from "../src/components/ui/product-image";

const meta = {
  title: "GIRA/Producto/Imagen",
  component: ProductImage,
  args: {
    product: "heineken",
    context: "isolated",
    alt: "Botella de Heineken",
  },
  decorators: [
    (Story) => (
      <div className="art">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductImage>;

export default meta;

type Story = StoryObj<typeof meta>;
export const Aislada: Story = {};
export const Hero: Story = { args: { context: "hero" } };
export const Tarjeta: Story = {
  args: { context: "card", product: "brahma", alt: "Botella de Brahma" },
};
export const Combo: Story = { args: { context: "combo" } };
export const Detalle: Story = { args: { context: "detail" } };
export const Campaña: Story = { args: { context: "campaign" } };
