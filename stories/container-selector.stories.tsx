import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";
import { ContainerSelector } from "../src/features/commerce/commerce-ui";
import type { PackSize } from "../src/features/commerce/catalog";

function ContainerExample({
  count,
  value,
  deposit,
}: {
  count: PackSize;
  value: number;
  deposit: number;
}) {
  const [bottles, setBottles] = useState(value);
  return (
    <ContainerSelector
      count={count}
      value={bottles}
      deposit={deposit}
      onChange={setBottles}
    />
  );
}

const meta = {
  title: "GIRA/Compra/Envases",
  component: ContainerExample,
  decorators: [
    (Story) => (
      <div className="store">
        <Story />
      </div>
    ),
  ],
  args: { count: 6, value: 0, deposit: 2000 },
  argTypes: {
    count: { control: "inline-radio", options: [3, 6, 12] },
    value: { control: false },
    deposit: { control: { type: "number", min: 0 } },
  },
  parameters: {
    docs: {
      description: {
        component:
          "Radio nativo por estado y selector de cantidad cuando faltan algunos envases. Los cambios anuncian el cargo. La cantidad queda acotada al pack.",
      },
    },
  },
} satisfies Meta<typeof ContainerExample>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Ninguno: Story = {};
export const Algunos: Story = { args: { value: 2 } };
export const Todos: Story = {
  args: { value: 6, count: 6 },
  argTypes: { count: { control: false } },
};
