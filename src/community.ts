import type { Word } from './dictionary'

const slug = import.meta.env.VITE_GITHUB_REPOSITORY ?? 'jingx8885/foomword'
export const repository = slug && /^[\w-]+\/[\w.-]+$/.test(slug) ? `https://github.com/${slug}` : ''

export function feedbackLink(entry: Word) {
  const query = new URLSearchParams({
    template: 'content.yml',
    title: `[${entry.field}] ${entry.name.en}`,
    context: `content/words/${entry.field}/${entry.id}.ts`,
  })
  return `${repository}/issues/new?${query}`
}
