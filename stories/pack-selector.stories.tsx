import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState, type ComponentProps } from "react";
import { PackSelector } from "../src/features/commerce/commerce-ui";
import { products, type PackSize } from "../src/features/commerce/catalog";

type ExampleProps = Omit<
  ComponentProps<typeof PackSelector>,
  "value" | "select"
>;

function PackExample(props: ExampleProps) {
  const [size, setSize] = useState<PackSize>(3);
  return <PackSelector {...props} value={size} select={setSize} />;
}

const meta = {
  title: "GIRA/Compra/Packs",
  component: PackExample,
  decorators: [
    (Story) => (
      <div className="store">
        <Story />
      </div>
    ),
  ],
  args: {
    basePath: "",
    product: products[1],
    available: 12,
    variant: "visual",
  },
  argTypes: {
    basePath: { control: false },
    product: { control: false },
    available: { control: { type: "number", min: 0 } },
    variant: { control: "inline-radio", options: ["visual", "compact"] },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Selección nativa de 3, 6 o 12 unidades. El arte es simbólico. Las opciones agotadas quedan deshabilitadas y el foco es visible.",
      },
    },
  },
} satisfies Meta<typeof PackExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Visual: Story = {};
export const Compacto: Story = { args: { variant: "compact" } };
export const StockLimitado: Story = { args: { available: 6 } };

export const Selected: Story = {};
export const Disabled: Story = { args: { available: 0 } };
