import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  imageContexts,
  ProductImage,
  type ProductImageProps,
} from "../src/components/ui/product-image";

const meta = {
  title: "GIRA/Producto/Imagen",
  component: ProductImage,
  args: {
    productId: "heineken",
    variant: "isolated",
    alt: "Botella de Heineken",
  },
  argTypes: {
    productId: { control: "select", options: ["heineken", "brahma-chopp"] },
    variant: { control: "select", options: imageContexts },
    scale: { control: { type: "range", min: 0.5, max: 1.6, step: 0.05 } },
    glowIntensity: { control: { type: "range", min: 0, max: 1, step: 0.05 } },
    objectFit: { control: "inline-radio", options: ["contain", "cover"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Imagen canónica con un encuadre individual, ajuste proporcional y halo original. Las capas de resplandor y sombra adicionales son opcionales.",
      },
    },
  },
  decorators: [
    (Story, { args }) => (
      <div
        className="art"
        style={{
          height:
            args.variant === "hero" || args.variant === "promotional"
              ? 280
              : 170,
        }}
      >
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ProductImage>;

export default meta;

type Story = StoryObj<Extract<ProductImageProps, { productId: string }>>;
export const Aislada: Story = {};
export const Hero: Story = { args: { variant: "hero" } };
export const Card: Story = {
  args: {
    variant: "card",
    productId: "brahma-chopp",
    alt: "Botella de Brahma Chopp",
  },
};
export const Detail: Story = { args: { variant: "detail" } };
export const Pack: Story = { args: { variant: "pack" } };
export const Thumbnail: Story = { args: { variant: "thumbnail" } };
export const Cart: Story = { args: { variant: "cart" } };
export const Promotional: Story = { args: { variant: "promotional" } };
