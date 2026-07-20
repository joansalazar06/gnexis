import { defineConfig } from 'vitest/config'

// Config de Vitest para tests de backend (Cloud Functions) y de reglas de
// Firestore. Corren en Node (sin DOM) contra los emuladores locales de
// Firebase — se invocan siempre dentro de `firebase emulators:exec`
// (ver los scripts test:rules / test:backend en package.json).
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
    testTimeout: 20000,
    hookTimeout: 20000,
  },
})
