module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: ['eslint:recommended', 'plugin:prettier/recommended'],
  parserOptions: {
    ecmaVersion: 12,
    sourceType: 'module',
  },
  rules: {
    // Tus reglas de ESLint personalizadas aquí.
  },
  settings: {
    react: {
      version: 'detect',
    },
  },
};
