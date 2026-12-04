import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProductCard } from "../src/components/composite/product-card";
import { featuredProducts } from "../src/features/home/products";

const meta = {
  title: "GIRA/Producto/Pack",
  component: ProductCard,
  args: { product: featuredProducts[0], href: "#" },
  decorators: [
    (Story) => (
      <div className="tiles">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductCard>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Disponible: Story = {};
export const SinStock: Story = {
  args: { available: false, product: featuredProducts[1] },
};

export const Brahma: Story = { args: { product: featuredProducts[1] } };
export const Heineken: Story = { args: { product: featuredProducts[0] } };
export const OutOfStock: Story = { args: { available: false } };
