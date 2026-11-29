import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  try {
    sessionStorage.clear()
  } catch {
    /* yok say */
  }
})

// jsdom'da bulunmayabilecek API'ler
if (!globalThis.crypto?.randomUUID) {
  Object.defineProperty(globalThis, 'crypto', { value: { randomUUID: () => 'test-uuid-' + Math.random().toString(16).slice(2) } })
}
