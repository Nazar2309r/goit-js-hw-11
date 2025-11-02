import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: 'src', // 🟢 вказуємо, що всі HTML — у папці src
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
             },
    },
    outDir: '../dist', // куди збиратиметься продакшен
  },
  server: {
    open: '/index.html', // відкриє головну сторінку
  },
 define: {
    global: 'window',
  },
});

