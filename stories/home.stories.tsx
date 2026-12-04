import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Home } from "../src/features/home/home";

const meta = {
  title: "GIRA/Home",
  component: Home,
  args: { basePath: "" },
  decorators: [
    (Story) => (
      <div id="app">
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Home>;

export default meta;
export const Demo: StoryObj<typeof meta> = {};
export const SinArte: StoryObj<typeof meta> = { args: { showArtwork: false } };
