import type { VideoDefinition, WordDefinition } from '../content/types'
import { posts, researchers } from '../content/research'
import { fields, locales, targets, validWordId, type Field, type Language } from './data/word'

type Metadata = {
  id: string
  index: string
  name: Record<Language, string>
}
export type CodeWord = Metadata & WordDefinition & { field: Exclude<Field, 'video'>, source: string }
export type VideoWord = Metadata & Omit<VideoDefinition, 'name'> & { field: 'video' }
export type Word = CodeWord | VideoWord
export type Sort = 'featured' | 'az' | 'za' | 'unlearned'
export type Subject = 'all' | Field

export function normalize(text: string) {
  return text.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f'’]/g, '')
    .replace(/[-_‐‑–—\s]+/g, ' ').trim()
}

export function explain(entry: CodeWord, language: Language): WordDefinition['en']
export function explain(entry: Word, language: Language): Pick<WordDefinition['en'], 'name' | 'meaning'>
export function explain(entry: Word, language: Language) {
  if (entry.field === 'video') return { name: entry.name[language], meaning: entry.meaning[locales.indexOf(language)] }
  return entry[language] ?? entry.en
}

function buildCatalog() {
  const definitions = import.meta.glob<WordDefinition & { source: string }>(['../content/words/**/*.ts', '!../content/words/video/*.ts'], {
    eager: true, import: 'default',
  })
  const catalog = Object.fromEntries(fields.map(field => [field, [] as Word[]])) as Record<Field, Word[]>
  const ids = new Set<string>()
  for (const [path, entry] of Object.entries(definitions)) {
    const match = path.match(/^\.\.\/content\/words\/([^/]+)\/([^/]+)\.ts$/)
    const field = fields.find(item => item === match?.[1])
    const id = match?.[2]
    if (!field || field === 'video' || !id || !validWordId(id)) throw new Error(`Invalid word path ${path}`)
    if (ids.has(id)) throw new Error(`Duplicate word ID ${id} in ${path}`)
    if (!entry?.en?.name) throw new Error(`Missing English name in ${path}`)
    ids.add(id)
    const name = Object.fromEntries(locales.map(lang => [lang, (entry[lang] ?? entry.en).name])) as Record<Language, string>
    const index = normalize([...Object.values(name), entry.tags, field, entry.en.meaning, entry.zh?.meaning].join(' '))
    catalog[field].push({ ...entry, field, index, id, name })
  }
  const videos = import.meta.glob<VideoDefinition>('../content/words/video/*.ts', { eager: true, import: 'default' })
  for (const [path, entry] of Object.entries(videos)) {
    const id = path.split('/').pop()!.slice(0, -3)
    if (!validWordId(id) || ids.has(id)) throw new Error(`Invalid or duplicate video word ${path}`)
    ids.add(id)
    const name = Object.fromEntries(locales.map((lang, index) => [lang, entry.name[index]])) as Metadata['name']
    const index = normalize([...entry.name, ...entry.meaning, entry.tags, 'AI video AI视频生成 AI 视频生成'].join(' '))
    catalog.video.push({ ...entry, field: 'video', name, index, id })
  }
  for (const field of fields) {
    catalog[field].sort((left, right) => (left.order ?? Infinity) - (right.order ?? Infinity) || left.id.localeCompare(right.id, 'en'))
  }
  return catalog
}

export const catalog = buildCatalog()
const length = Math.max(...fields.map(field => catalog[field].length))
export const words = Array.from({ length }, (_, position) => fields.flatMap(field => catalog[field][position] ?? [])).flat()
export const byId = new Map(words.map(entry => [entry.id, entry]))
for (const { author, terms } of posts) {
  for (const id of terms) {
    const entry = byId.get(id)
    if (entry) entry.index += ` ${normalize(`@${author} ${researchers[author]}`)}`
  }
}
export const starters = [
  'coyote-time', 'hitstop', 'impact-frame', 'perceived-latency',
  'optimistic-ui', 'graceful-degradation', 'progressive-disclosure', 'information-scent',
  'liveness', 'deadlock-freedom', 'linearizability', 'vacuously-true',
].map(id => byId.get(id)!)

export function isStarterQuery(query: string) {
  return ['@poteto', 'poteto', '土豆姐', 'lauren tan'].includes(normalize(query))
}

const targetNames = new Set(targets.map(normalize))
const aliases = new Map([
  ['js', 'javascript'], ['ts', 'typescript'], ['py', 'python'],
  ['cpp', 'c++'], ['csharp', 'c#'], ['golang', 'go'],
])

export function searchWords(pool: Word[], query: string, lang: Language) {
  const text = normalize(query)
  if (!text) return pool
  if (isStarterQuery(text)) {
    const related = pool.filter(entry => entry.index.includes('@poteto'))
    return [...new Set([...related, ...starters.filter(entry => pool.includes(entry))])]
  }
  const terms = text.split(' ').map(term => aliases.get(term) ?? term)
  const subject = terms.filter(term => !targetNames.has(term)).join(' ') || text
  function priority(entry: Word) {
    const title = normalize(entry.name.en)
    const localTitle = normalize(entry.name[lang])
    if (title === text || localTitle === text) return 0
    if (title === subject || localTitle === subject) return 1
    if (title.startsWith(subject) || localTitle.startsWith(subject)) return 2
    if (title.includes(subject) || localTitle.includes(subject)) return 3
    if (normalize(entry.tags).split(' ').includes(subject)) return 4
    return 5
  }
  return pool.filter(entry => {
    const index = `${entry.index} ${normalize(explain(entry, lang).meaning)}`
    return terms.every(term => targetNames.has(term)
      ? entry.tags.toLowerCase().split(' ').includes(term)
      : index.includes(term))
  }).sort((left, right) => priority(left) - priority(right))
}

export async function execute(entry: WordDefinition) {
  try {
    const output = JSON.stringify(await entry.demo())
    return { output, passed: output === JSON.stringify(entry.expected) }
  } catch (error) {
    return { output: String(error), passed: false }
  }
}

export type Result = Awaited<ReturnType<typeof execute>>
