/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

const caminho = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// Site estático do domínio principal (lalelilo.com.br), publicado no GitHub Pages: tudo servido a partir da raiz.
// Portas diferentes das da Bio (5180/4180) para as duas rodarem juntas.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': caminho('./src') } },
  server: { port: 5181 },
  preview: { port: 4181 },
  test: { environment: 'jsdom', setupFiles: ['./src/test/setup.ts'], css: false },
})
