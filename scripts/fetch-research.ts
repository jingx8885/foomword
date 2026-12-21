import { mkdir, rename, writeFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'
import { posts, type Post } from '../content/research'
import { briefings } from '../content/briefings'
import { githubDetails, githubPath, publicPost, type GithubEntry } from './research-sources'

const { values } = parseArgs({ options: {
  discover: { type: 'boolean' }, discussion: { type: 'boolean' }, check: { type: 'boolean' }, id: { type: 'string' },
  kind: { type: 'string' },
} })
const output = 'output/research'
await mkdir(output, { recursive: true })
const checked = new Date().toISOString()
let remaining = Infinity

async function request<Value>(url: string): Promise<Value> {
  const github = new URL(url).hostname === 'api.github.com'
  if (github && remaining === 0) throw new Error('GitHub rate limit reached')
  const response = await fetch(url, {
    redirect: 'error', signal: AbortSignal.timeout(20000),
    headers: { Accept: 'application/json', 'User-Agent': 'Foomword-research/1.0 (+https://foomword.ai/research/)' },
  })
  if (github && response.headers.has('x-ratelimit-remaining')) remaining = Number(response.headers.get('x-ratelimit-remaining'))
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${new URL(url).hostname}`)
  return await response.json() as Value
}

async function store(name: string, value: unknown) {
  if (!/^[\w-]+$/.test(name)) throw new Error('Invalid source ID')
  const target = `${output}/${name}.json`
  const temporary = `${target}.${process.pid}.tmp`
  await writeFile(temporary, JSON.stringify(value, null, 2) + '\n')
  await rename(temporary, target)
}

async function load(post: Post) {
  if (post.kind === 'X') {
    const query = new URLSearchParams({ url: post.source.replace('x.com', 'twitter.com'), omit_script: 'true' })
    return publicPost(post.source, await request(`https://publish.x.com/oembed?${query}`))
  }
  const { path, discussion } = githubPath(post.source)
  const record = githubDetails(await request<GithubEntry>(path), post.kind)
  if (!record.body || record.source !== post.source) throw new Error('Source missing or moved')
  if (!values.discussion || !record.comments) return record
  const comments = await request<Pick<GithubEntry, 'user' | 'html_url' | 'created_at' | 'body'>[]>(discussion)
  return { ...record, discussion: comments.filter(comment => comment.user?.type === 'User' && comment.body).map(comment => ({
    author: comment.user.login, source: comment.html_url, date: comment.created_at, text: comment.body,
  })), moreComments: record.comments > comments.length }
}

if (values.discover) {
  const repos = new Set(posts.filter(post => post.kind !== 'X').map(post => githubPath(post.source).base))
  const known = new Set(posts.map(post => post.source))
  const candidates = []
  for (const base of repos) {
    const recent = await request<GithubEntry[]>(`${base}/pulls?state=all&sort=created&direction=desc&per_page=12`)
    for (const item of recent) {
      if (item.user.type !== 'User' || known.has(item.html_url) || !item.body) continue
      const record = githubDetails(item, 'PR')
      if (record.body.length >= 250 && (record.measurements.length || record.checks.length)) candidates.push(record)
    }
  }
  candidates.sort((left, right) => right.created.localeCompare(left.created))
  await store('candidates', { checked, candidates })
  console.log(`${candidates.length} candidates from ${repos.size} repositories in ${output}/candidates.json`)
} else {
  const chosen = posts.filter(item => (!values.id || item.id === values.id) && (!values.kind || item.kind === values.kind))
  if (!chosen.length) throw new Error(`Unknown post ${values.id}`)
  let problems = 0
  for (const post of chosen) {
    try {
      const record = await load(post)
      const info = briefings[post.id]
      const changes = [
        record.created.slice(0, 16) !== `${post.date}T${info.time}` && `source time ${record.created}`,
        record.author.toLowerCase() !== post.author.toLowerCase() && `source author ${record.author}`,
        info.status !== record.status && `source status ${record.status}`,
        ...(['commits', 'files', 'additions', 'deletions'] as const).map(key =>
          info.changes && 'commits' in record && record[key] !== info.changes[key] && `${key} ${record[key]}`),
      ].filter(Boolean)
      await store(post.id, { checked, ...record })
      if (changes.length) problems++
      console.log(`${post.id} · ${record.body.length} chars · ${record.status}${changes.length ? ` · review ${changes.join(', ')}` : ''}`)
    } catch (error) {
      console.error(post.id, String(error))
      problems++
      process.exitCode = 1
    }
  }
  console.log(`${chosen.length} sources, ${problems} need review. Local material in ${output}`)
  if (problems && values.check) process.exitCode = 1
}
