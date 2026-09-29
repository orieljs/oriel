import { TESTING_ENVIRONMENT } from '@orieljs/framework/testing'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  // Vitest runs the dev JSX runtime by default; the framework only exports jsx-runtime.
  oxc: { jsx: { runtime: 'automatic', importSource: '@orieljs/framework', development: false } },
  // Bun loads .env before the tests start, so the testing values are set here to win over it.
  test: {
    include: ['tests/**/*.test.{ts,tsx}'],
    environment: 'node',
    env: { ...TESTING_ENVIRONMENT },
    // The framework imports the app's config, routes and models at runtime; running it through Vitest lets those
    // TypeScript files resolve the same way the app's own imports do.
    server: { deps: { inline: ['@orieljs/framework'] } },
  },
})
