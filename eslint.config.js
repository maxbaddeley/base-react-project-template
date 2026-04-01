import js from '@eslint/js'
import globals from 'globals'
import reactX from 'eslint-plugin-react-x'
import tseslint from 'typescript-eslint'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'
import eslintConfigPrettier from 'eslint-config-prettier'
import reactJsx from 'eslint-plugin-react-jsx'
import reactNamingConvention from 'eslint-plugin-react-naming-convention'
import reactWebApi from 'eslint-plugin-react-web-api'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      reactHooks.configs.flat.recommended,
      reactX.configs.flat.recommended,
      reactJsx.configs.flat.recommended,
      reactRefresh.configs.vite,
      eslintConfigPrettier,
      reactNamingConvention.configs.flat.recommended,
      reactWebApi.configs.flat.recommended,
      reactDom.configs.flat.recommended,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    rules: {
      'react-x/no-class-component': 'warn',
      'react-naming-convention/context-name': 'warn',
      'react-web-api/no-leaked-event-listener': 'warn',
    },
  },
])
