import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const isDevelopment = mode === "development";

  return {
    server: {
      host: "::",
      port: 8080,
      strictPort: true,
      open: false,
      hmr: {
        overlay: false,
      },
    },

    preview: {
      host: "::",
      port: 8080,
      strictPort: true,
    },

    plugins: [
      react({
        jsxImportSource: undefined,
        tsDecorators: true,
      }),
    ],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    define: {
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },

    build: {
      outDir: "dist",
      sourcemap: isDevelopment,
      minify: "esbuild",
      target: "esnext",
      cssCodeSplit: true,
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },

    optimizeDeps: {
      include: ["react", "react-dom"],
    },
  };
});