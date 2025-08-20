import globals from 'globals';
import pluginJs from '@eslint/js';
import pluginReact from 'eslint-plugin-react';
import prettierPlugin from 'eslint-plugin-prettier';
import prettierConfig from 'eslint-config-prettier';

export default [
  {
    languageOptions: {
      globals: globals.browser,
    },
  },
  pluginJs.configs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    plugins: {
      react: pluginReact,
      prettier: prettierPlugin,
    },
    rules: {
      ...pluginReact.configs.recommended.rules,
      ...prettierPlugin.configs.recommended.rules,
      // Puedes agregar o sobrescribir reglas aquí
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  prettierConfig,
];
