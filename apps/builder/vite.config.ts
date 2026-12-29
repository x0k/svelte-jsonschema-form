import { resolve } from "node:path";

import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";
import { playwright } from "@vitest/browser-playwright";
import { importMapPlugin } from "meta/vite-importmap";
import Icons from "unplugin-icons/vite";
import { defineConfig } from "vitest/config";

export default defineConfig({
  base: "/svelte-jsonschema-form/builder3/",
  plugins: [
    tailwindcss(),
    svelte(),
    Icons({ compiler: "svelte" }),
    importMapPlugin({
      imports: {
        zod: "zod",
        valibot: "valibot",
      },
    }),
  ],
  resolve: {
    alias: {
      $lib: resolve("./src/lib"),
      examples: resolve(import.meta.dirname, "../../examples"),
    },
  },
  optimizeDeps: {
    exclude: ["@jis3r/icons"],
    include: ["@svar-ui/svelte-core", "svelte-sonner"],
  },
  test: {
    include: ["src/**/*.svelte.test.ts"],
    setupFiles: ["vitest-browser-svelte"],
    browser: {
      enabled: true,
      provider: playwright(),
      headless: true,
      instances: [
        {
          browser: "chromium",
          viewport: { width: 1600, height: 1200 },
        },
      ],
    },
  },
});
