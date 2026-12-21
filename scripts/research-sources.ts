import type { Post } from '../content/research'

export type GithubEntry = {
  html_url: string
  title: string
  user: { login: string, type: string }
  created_at: string
  updated_at: string
  merged_at?: string | null
  closed_at?: string | null
  state: 'open' | 'closed'
  draft?: boolean
  body: string | null
  comments: number
  commits?: number
  changed_files?: number
  additions?: number
  deletions?: number
  review_comments?: number
  labels: { name: string }[]
}

export function githubPath(source: string) {
  const parsed = source.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)\/(pull|issues)\/(\d+)$/)
  if (!parsed) throw new Error(`Unsupported public source ${source}`)
  const [, repo, kind, number] = parsed
  const base = `https://api.github.com/repos/${repo}`
  return { repo, base, path: `${base}/${kind === 'pull' ? 'pulls' : 'issues'}/${number}`, discussion: `${base}/issues/${number}/comments?per_page=100` }
}

export function githubDetails(item: GithubEntry, kind: Post['kind']) {
  const body = (item.body ?? '').replace(/<!--[\s\S]*?-->/g, '').trim()
  const lines = body.split(/\r?\n/)
  return {
    source: item.html_url, title: item.title, author: item.user.login, created: item.created_at, updated: item.updated_at,
    status: item.merged_at ? 'merged' : item.state === 'closed' ? 'closed' : kind === 'RFC' ? 'proposal' : item.draft ? 'draft' : 'open',
    merged: item.merged_at, closed: item.closed_at, labels: item.labels.map(label => label.name),
    commits: item.commits, files: item.changed_files, additions: item.additions, deletions: item.deletions,
    comments: item.comments, reviews: item.review_comments,
    sections: lines.filter(line => /^#{1,6}\s+\S/.test(line)),
    measurements: lines.filter(line => /(\d[\d,.]*\s*(?:%|[munµ]?s\b|[kmgt]i?b\b|tokens?\/s|x\b)|p(?:50|90|95|99)\b|^\s*\|.*\d.*\|)/i.test(line)),
    checks: lines.filter(line => /\b(?:pytest|unittest|vitest|test(?:ed|ing|s)?|repro(?:duce)?|benchmark(?:ed|s)?)\b/i.test(line)),
    links: [...new Set(body.match(/https:\/\/[^\s)>"'`]+/g) ?? [])],
    body,
  }
}

function plainText(html: string) {
  const replacements: Record<string, string> = { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ', hellip: '…' }
  return html.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '').replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (entity, key: string) => {
    if (!key.startsWith('#')) return Object.hasOwn(replacements, key) ? replacements[key] : entity
    const code = key[1] === 'x' ? parseInt(key.slice(2), 16) : Number(key.slice(1))
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : entity
  }).trim()
}

export function publicPost(source: string, embed: { html: string, author_url: string }) {
  const id = source.match(/^https:\/\/x\.com\/\w+\/status\/(\d+)$/)?.[1]
  const author = embed.author_url.match(/^https:\/\/(?:twitter|x)\.com\/(\w+)\/?$/i)?.[1]
  const paragraph = embed.html.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i)?.[1]
  if (!id || !author || !paragraph) throw new Error('Public preview unavailable')
  const body = plainText(paragraph)
  const partial = /(?:…|\.\.\.)(?:\s+(?:pic\.twitter\.com\/\S+|https?:\/\/\S+))*$/.test(body)
  const created = new Date(Number((BigInt(id) >> 22n) + 1288834974657n)).toISOString()
  return { source, author, created, status: partial ? 'excerpt' : 'post', body, preview: true }
}
