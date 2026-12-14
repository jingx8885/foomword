import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'

const packages = [
  'react', 'react-dom', 'scheduler', 'lucide-react',
  '@fontsource-variable/dm-sans', '@fontsource/jersey-10', 'rolldown', 'vite',
]

function notices() {
  const parts = ['LICENSE', 'LICENSE-CONTENT.md', 'LICENSE-CC-BY-4.0.txt'].map(file =>
    `Foomword · ${file}\n\n${readFileSync(file, 'utf8')}`)
  for (const name of packages) {
    const file = name === 'vite' ? 'LICENSE.md' : 'LICENSE'
    const text = readFileSync(`node_modules/${name}/${file}`, 'utf8')
    parts.push(`${name}\n\n${text.split('# Licenses of bundled dependencies')[0].trimEnd()}`)
  }
  return parts.join('\n\n' + '='.repeat(72) + '\n\n') + '\n'
}

export function licenses(): Plugin {
  return {
    name: 'foomword-licenses',
    configureServer(server) {
      server.middlewares.use('/licenses.txt', (_, response) => {
        response.setHeader('Content-Type', 'text/plain; charset=utf-8')
        response.end(notices())
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: notices() })
    },
  }
}
