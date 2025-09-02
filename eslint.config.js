export default defineConfig([
  globalIgnores(['dist']), // ✅ Ignore dist folder (build output)

  {
    files: ['**/*.{js,jsx}'],  // ✅ Apply to JS + JSX files
    extends: [
      js.configs.recommended,             // ✅ Recommended JS rules
      reactHooks.configs['recommended-latest'], // ✅ React Hooks linting
      reactRefresh.configs.vite,          // ✅ React Refresh (Vite HMR)
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser, // ✅ Adds browser globals (window, document, etc.)
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true }, // ✅ Enable JSX parsing
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
      // ✅ Disallows unused vars, but ignores ones starting with CAPITAL or _
    },
  },
])
