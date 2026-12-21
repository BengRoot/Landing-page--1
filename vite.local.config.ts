import { readFileSync } from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const generatedTailwind = readFileSync(
  path.resolve(import.meta.dirname, '.local-tailwind.css'),
  'utf8',
);

const prebuiltTailwind = {
  name: 'prebuilt-tailwind',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!id.replace(/\\/g, '/').endsWith('/src/styles/globals.css')) return null;

    return code
      .replace('@import "tailwindcss";', '')
      .replace('@import "./tokens.css";', `@import "./tokens.css";\n${generatedTailwind}`);
  },
};

export default defineConfig({
  plugins: [react(), prebuiltTailwind],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
  },
});
