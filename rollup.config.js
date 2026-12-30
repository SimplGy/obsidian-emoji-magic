import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import typescript from '@rollup/plugin-typescript';

export default {
  input: 'src/main.ts',
  output: {
    dir: '.',
    sourcemap: 'inline',
    format: 'cjs',
    exports: 'default'
  },
  external: ['obsidian'],
  plugins: [
    nodeResolve({ browser: true }),
    // Obsidian 1.15+ ships its API as native ES6 classes. Compiling to ES5 makes
    // TypeScript emit `__extends`, which calls the base class with `.apply(...)`,
    // and that throws "Class constructor Plugin cannot be invoked without 'new'".
    // `include` is spelled out because the plugin's default is the extglob
    // `**/*.ts+(|x)`, which picomatch 2.3.2 no longer matches, so the plugin
    // silently skips every .ts file and rollup gets handed raw TypeScript.
    typescript({ module: 'CommonJS', target: 'ES2018', include: ['src/**/*.ts'] }),
    commonjs({ extensions: ['.js', '.ts'] }) // the ".ts" extension is required
  ]
};