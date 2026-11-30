import { defineConfig } from 'vite';

const focusRingFix = {
  name: 'focus-ring-fix',
  enforce: 'post',
  generateBundle(_options, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type !== 'asset' || !file.fileName.endsWith('.css')) continue;
      file.source = String(file.source)
        .replace('button:focus:not(:focus-visible){outline:0}', 'button:focus:not(:focus-visible){outline:2px solid var(--action);outline-offset:2px}')
        .replace('.form-control-plaintext:focus{outline:0}', '.form-control-plaintext:focus{outline:2px solid var(--action);outline-offset:2px}')
        .replace('.form-range:focus{outline:0}', '.form-range:focus{outline:2px solid var(--action);outline-offset:2px}');
    }
  },
};

export default defineConfig({
  base: './',
  plugins: [focusRingFix],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
