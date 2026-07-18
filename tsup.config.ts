import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["cjs"],
  target: "node20",
  dts: false,
  splitting: false,
  sourcemap: true,
  clean: true,
  minify: false,
  noExternal: [], // keep node_modules external — don't bundle fastify
});
