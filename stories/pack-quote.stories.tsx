import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect, userEvent, within } from "storybook/test";
import { activeProducts } from "../src/features/commerce/catalog";
import { PackDetailPage, PackQuote } from "../src/features/commerce/pack-quote";

const meta = {
  id: "gira-pack-quote",
  title: "GIRA/Producto/Cotización de pack",
  component: PackQuote,
  args: { product: activeProducts[0], basePath: "", available: 24, initialSize: 6 },
  argTypes: { available: { control: { type: "number", min: 0, step: 1 } } },
} satisfies Meta<typeof PackQuote>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Disponible: Story = {
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement);
    const [three, six, twelve] = ui.getAllByRole("radio");
    await expect(six).toBeChecked();
    await expect(ui.getByRole("status")).toHaveTextContent("$34.000");
    await userEvent.click(three);
    await expect(ui.getByRole("status")).toHaveTextContent("$18.000");
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    await expect(twelve).toBeChecked();
    await expect(ui.getByRole("status")).toHaveTextContent("$68.000");
    await userEvent.click(six);
  },
};
export const Limitado: Story = {
  args: { available: 5 },
};
export const Recuperacion: Story = {
  args: { available: 5 },
  play: async ({ canvasElement }) => {
    const ui = within(canvasElement);
    const [three, six, twelve] = ui.getAllByRole("radio");
    await expect(six).toBeDisabled();
    await expect(twelve).toBeDisabled();
    await expect(ui.getByRole("status")).toHaveTextContent("Elegí otro tamaño");
    await userEvent.click(three);
    await expect(ui.getByRole("status")).toHaveTextContent("$18.000");
  },
};
export const Agotado: Story = { args: { available: 0 } };
export const Fotografia: Story = { args: { variant: "visual" } };
export const OtraMarca: Story = { args: { product: activeProducts[1] } };
export const Pagina: Story = {
  args: { available: 5 },
  render: (args) => <PackDetailPage {...args} />,
};
