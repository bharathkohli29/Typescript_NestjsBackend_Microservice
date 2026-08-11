import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['Tools/vitest/**/*.spec.ts', 'Tools/stryker-mutator/**/*.spec.ts']
  }
});
