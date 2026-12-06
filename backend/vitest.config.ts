import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    coverage: {
      // Inclui todo o código-fonte, mesmo arquivos que nenhum teste carrega.
      include: ['src/**/*.ts'],
      reporter: ['text', 'json-summary'],
    },
  },
});
