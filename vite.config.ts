import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fields } from './src/data/word.ts'
import { includeExample } from './scripts/examples.ts'
import { licenses } from './scripts/licenses.ts'

export default defineConfig({
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'runtime', test: /node_modules/ },
            ...fields.map(field => ({ name: field, test: new RegExp(`/content/words/${field}/`) })),
          ],
        },
      },
    },
  },
  plugins: [
    licenses(),
    {
      name: 'foomword-examples',
      enforce: 'pre',
      transform(content, id) {
        if (/\/content\/words\/(?!video\/).+\.ts$/.test(id)) {
          return { code: includeExample(content, id), map: null }
        }
      },
    },
    react(),
  ],
})
