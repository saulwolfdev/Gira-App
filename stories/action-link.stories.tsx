import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ActionLink } from "../src/components/ui/action-link";

const meta = {
  title: "GIRA/Acciones/Enlace",
  component: ActionLink,
  args: { href: "#combos", children: "Explorar combos" },
} satisfies Meta<typeof ActionLink>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Principal: Story = {};
export const Secundario: Story = { args: { variant: "secondary" } };
