// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

const config = defineConfig({
  nitro: { preset: "vercel" },
  tanstackStart: { server: { entry: "server" } },
});

export default (env: import("vite").ConfigEnv) => {
  const { mode } = env;
  // Keep mail credentials on the server while making ignored .env.local work in dev.
  if (mode === "development") {
    const localEnv = loadEnv(mode, process.cwd(), "");
    for (const key of ["RESEND_API_KEY", "CAREER_EMAIL_FROM"]) {
      if (!process.env[key] && localEnv[key]) process.env[key] = localEnv[key];
    }
  }

  return config(env);
};
