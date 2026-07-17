/**
 * eslint.config.js — CODE QUALITY / LINT RULES
 *
 * BEGINNER GUIDE
 * ─────────────────────────────────────────────────────────────────────────────
 * Purpose:
 *   ESLint scans your JavaScript/JSX files for common mistakes and bad patterns
 *   before they become bugs. Run with `npm run lint` (if configured in package.json).
 *
 * What it checks here:
 *   • Recommended JavaScript rules (@eslint/js)
 *   • React Hooks rules (e.g. don't call hooks inside conditions)
 *   • React Refresh rules (safe hot-reload during `npm run dev`)
 *   • Ignores the `dist/` build output folder
 *
 * This file does NOT affect how the app looks or runs in the browser —
 * it only helps catch errors while you code.
 */
import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
])
