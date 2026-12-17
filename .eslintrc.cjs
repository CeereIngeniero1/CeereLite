module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs', 'pru.jsx', 'pruebas.jsx', 'pruebas.md', 'pruebas.json'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  overrides: [
    {
      files: ['server/**/*.js', 'test/**/*.js'],
      env: { node: true, es2020: true },
    },
    {
      files: [
        'src/components/Rips/Modal XML/ModalXML.jsx',
        'src/components/Evolucion/Footer.jsx',
      ],
      rules: { 'no-inner-declarations': 'off' },
    },
  ],
  rules: {
    'no-unused-vars': ['warn'],
    'no-undef': 'off',
    'react/jsx-no-target-blank': 'off',
    'react/prop-types': 'off',
    'react/jsx-no-unknown-property': 'off',
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
  },
};
