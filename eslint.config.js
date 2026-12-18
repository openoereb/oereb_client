import js from "@eslint/js";
import globals from "globals";
import eslintReact from "@eslint-react/eslint-plugin";
import vitest from "@vitest/eslint-plugin";
import vitestGlobals from "eslint-plugin-vitest-globals";
import simpleImportSort from "eslint-plugin-simple-import-sort";

export default [
  js.configs.recommended,
  eslintReact.configs["recommended"],
  {
    files: [
      "oereb_client/**/*.{js,jsx,mjs,cjs,ts,tsx}",
      "test/**/*.{js,jsx,mjs,cjs,ts,tsx}"
    ],
    ignores: [
      "test/js/**/assets/**/*.js",
      "node_modules/**/*.{js,jsx,mjs,cjs,ts,tsx}",
    ],
    plugins: {
      vitest,
      vitestGlobals,
      "simple-import-sort": simpleImportSort
    },
    languageOptions: {
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      },
      globals: {
        ...globals.browser,
        ...vitest.environments.env.globals,
        ...vitestGlobals.environments.env.globals,
        proj4: "readonly",
        "__dirname": "readonly",
        global: "readonly"
      }
    },
    settings: {
      react: {
        version: "detect"
      }
    },
    rules: {
      ...vitest.configs.recommended.rules,
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
      "max-len": ["error", {code: 110}]
    }
  }
];
