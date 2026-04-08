// File cấu hình cho Rollup để bundle code TypeScript thành JavaScript
export default {
  input: 'dist/main.js',
  output: {
    file: 'main.js',
    format: 'cjs',
    exports: 'named'
  },
  external: ['Game', 'Memory', 'Creep', 'Spawn', 'Structure']
};
