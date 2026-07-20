import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Config de Vitest para el frontend (componentes + storage). Los tests de
// backend/reglas de Firestore usan vitest.backend.config.ts (entorno node,
// contra los emuladores).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
