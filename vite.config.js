import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        category: resolve(__dirname, 'src/pages/category.html'),
        decoration: resolve(__dirname, 'src/pages/decoration.html'),
        'decoration-create': resolve(__dirname, 'src/pages/decoration-create.html'),
        product: resolve(__dirname, 'src/pages/product.html'),
        'product-detail': resolve(__dirname, 'src/pages/product-detail.html'),
        order: resolve(__dirname, 'src/pages/order.html'),
        'order-detail': resolve(__dirname, 'src/pages/order-detail.html'),
        'order-refund': resolve(__dirname, 'src/pages/order-refund.html'),
        'banned-keyword': resolve(__dirname, 'src/pages/banned-keyword.html'),
      },
    },
  },
})
