/// <reference types="vitest/config" />
import { readdirSync, statSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'

import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

import pkg from './package.json'

/**
 * One lib entry per source module (excluding stories/tests). Multi-entry output means
 * each component compiles to its own file, so a consumer importing `{ FormInput }` only
 * pulls its module graph — the hook-form / auth / router modules (and their peer deps)
 * are never loaded unless something the consumer uses actually imports them.
 */
const collectEntries = (dir: string): Record<string, string> => {
  const entries: Record<string, string> = {}
  for (const name of readdirSync(dir)) {
    const full = join(dir, name)
    if (statSync(full).isDirectory()) {
      Object.assign(entries, collectEntries(full))
    } else if (
      /\.tsx?$/.test(name) &&
      !name.endsWith('.d.ts') &&
      !/\.(stories|test)\.tsx?$/.test(name)
    ) {
      const key = relative('src', full).replace(/\.tsx?$/, '').replace(/\\/g, '/')
      entries[key] = resolve(full)
    }
  }
  return entries
}

/**
 * Everything the consumer installs (deps + peers) is left external so it is NOT
 * bundled. Bundling third-party CJS packages into the ESM build produces
 * `Dynamic require of "..." is not supported` at runtime. As externals they become
 * plain `import` statements the host bundler resolves normally.
 */
const externalPackages = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  'react/jsx-dev-runtime',
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys(pkg.dependencies ?? {}),
]

const isExternal = (id: string): boolean => {
  if (id.includes('?inline') || id.endsWith('.css')) return false
  return externalPackages.some((name) => id === name || id.startsWith(`${name}/`))
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Compila el CSS de Tailwind DENTRO de este build. El consumidor recibe
    // `consus-react-forms.css` ya generado y no necesita instalar ni configurar
    // Tailwind para usar la librería.
    tailwindcss(),
    dts({
      include: ['src'],
      exclude: ['**/*.stories.tsx', '**/*.test.tsx', '**/*.test.ts', 'vitest.setup.ts'],
      insertTypesEntry: true,
      rollupTypes: false,
    }),
  ],
  // `@consus/react-ui` is a peer dependency, so force a single copy of React to
  // avoid duplicate-instance issues when it is linked locally.
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  build: {
    lib: {
      entry: collectEntries(resolve(__dirname, 'src')),
      formats: ['es', 'cjs'],
      fileName: (format, entryName) => `${entryName}.${format === 'es' ? 'js' : 'cjs'}`,
    },
    rollupOptions: {
      external: isExternal,
      output: {
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (asset) =>
          asset.names?.some((n) => n.endsWith('.css')) ? 'consus-react-forms.css' : '[name][extname]',
      },
    },
    sourcemap: true,
    cssCodeSplit: false,
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    css: false,
    include: ['src/**/*.test.{ts,tsx}'],
    // Rendering a control pulls @consus/react-ui, whose UI primitives import CJS
    // packages (react-collapse, react-datepicker, …). Inlining routes them through
    // Vite's transform so CJS named-export interop works under Node/Vitest.
    server: {
      deps: {
        inline: [
          /@consus\/react-ui/,
          'react-collapse',
          'react-datepicker',
          'react-paginate',
          'react-bootstrap-typeahead',
          'react-tiny-popover',
          'react-overlays',
          'rc-switch',
        ],
      },
    },
  },
})
