/**
 * vite.config.js — BUILD TOOL SETTINGS
 *
 * BEGINNER GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 * Purpose:
 *   Vite is the tool that runs your dev server (`npm run dev`) and bundles
 *   your code for production (`npm run build`). This file tells Vite how to
 *   behave for this project.
 *
 * What it does here:
 *   • Loads @vitejs/plugin-react so Vite understands .jsx files and React
 *   • No custom paths or ports — defaults work for local development
 *
 * You rarely need to edit this unless adding aliases, proxy APIs, etc.
 * Docs: https://vite.dev/config/
 */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
