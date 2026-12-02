import type { StorybookConfig } from "@storybook/nextjs-vite";

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.tsx"],
  staticDirs: ["../public"],
  framework: "@storybook/nextjs-vite",
};

export default config;
