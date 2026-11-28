import { resolve } from "path";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/",

  root: "src/",

  server: {
    watch: {
      usePolling: true,
    },
  },

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        cart: resolve(__dirname, "src/cart/index.html"),
        checkout: resolve(__dirname, "src/checkout/index.html"),
        success: resolve(__dirname, "src/checkout/success.html"),
        login: resolve(__dirname, "src/login/index.html"),
        orders: resolve(__dirname, "src/orders/index.html"),
        product: resolve(__dirname, "src/product_pages/index.html"),
        product_listing: resolve(__dirname, "src/product_listing/index.html"),
        tents: resolve(__dirname, "src/tents/index.html"),
      },
    },
  },
});