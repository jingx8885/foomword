import { fields, locales, type Field, type Language } from './data/word'
import { byId, type Word } from './dictionary'
import { flows } from './flows'
import { projects } from './projects/index'
import { toolIds, type ToolId } from '../content/tools'
import { posts, type Post } from '../content/research'

export const stageLink = (field: Field, step: number) => `#projects/${field}/${step + 1}`
export const flowLink = (field: Field, step: number) => `#flow/${field}/${step + 1}`

export type Route = {
  section: 'home' | 'flow' | 'projects' | 'words' | 'research' | 'tools' | 'daily' | 'support'
  project?: Field
  flow?: Field
  tool?: ToolId
  post?: Post
  saved?: boolean
  step: number
  lesson?: Word
  standalone?: boolean
}

export function readRoute(hash: string, search = ''): Route {
  const [section, name, position, word] = hash.slice(1).split('/')
  const field = fields.find(item => item === name)
  const index = Math.max(0, (Number(position) || 1) - 1)
  const step = Number.isInteger(index) ? index : 0
  if (section === 'tools') return { section, step: 0, tool: toolIds.find(id => id === name) }
  if (section === 'support' || section === 'daily') return { section, step: 0 }
  if (section === 'research') {
    const post = posts.find(item => item.id === name)
    return { section, post, step: 0, lesson: byId.get(post ? position : name) }
  }
  if (section === 'projects') {
    return {
      section, project: field, step: field ? Math.min(step, projects[field].steps.length) : 0,
      lesson: byId.get(field ? word : name === 'word' ? position : ''),
    }
  }
  if (section === 'words' || section === 'saved' || byId.has(section) || (!section && new URLSearchParams(search).has('q'))) {
    return { section: 'words', saved: section === 'saved', step: 0, lesson: byId.get(section === 'words' || section === 'saved' ? name : section) }
  }
  const flow = field ?? fields[0]
  return { section: 'flow', flow, step: Math.min(step, flows[flow].length - 1), lesson: byId.get(word) }
}

export function viewLink(route: Route) {
  if (route.flow) return flowLink(route.flow, route.step)
  if (route.project) return stageLink(route.project, route.step)
  if (route.section === 'projects') return '#projects'
  if (route.section === 'research') return route.post ? postLink(route.post) : '#research'
  if (route.section === 'home') return ''
  if (route.section !== 'words') return `#${route.section}${route.tool ? `/${route.tool}` : ''}`
  return route.saved ? '#saved' : '#words'
}

export const wordLink = (id: string) => `#words/${id}`
export const toolLink = (id: ToolId) => `#tools/${id}`
export const postLink = (post: Post) => `#research/${post.id}`
export const langTag = (lang: Language) => lang === 'zh' ? 'zh-Hans' : lang
export const localeRoot = (lang: Language) => lang === 'en' ? '/' : `/${lang}/`

export function pagePath(link: string, lang: Language) {
  const root = localeRoot(lang)
  if (!link) return root
  const route = readRoute(link)
  if (route.lesson) return `${root}words/${route.lesson.id}/`
  if (route.saved) return `${root}words/#saved`
  if (route.project && route.step === projects[route.project].steps.length) {
    return `${root}projects/${route.project}/${route.step}/${viewLink(route)}`
  }
  return `${root}${viewLink(route).slice(1)}/`
}

export function readPage({ pathname, hash, search }: Pick<URL, 'pathname' | 'hash' | 'search'>) {
  const parts = pathname.split('/').filter(part => part && part !== 'index.html')
  const lang = locales.find(item => item === parts[0]) ?? 'en'
  if (parts[0] === lang) parts.shift()
  const link = parts.length ? `#${parts.join('/')}` : ''
  let route: Route
  if (hash && hash !== '#') route = readRoute(hash, search)
  else if (!link && !new URLSearchParams(search).has('q')) route = { section: 'home', step: 0 }
  else {
    route = readRoute(link, search)
    if (route.lesson) route.standalone = true
  }
  return { lang, route, search }
}

export function publicPages() {
  return [
    '', '#words', '#projects', '#research', '#tools', '#support', '#daily',
    ...posts.map(postLink), ...toolIds.map(toolLink), ...Array.from(byId.keys(), wordLink),
    ...fields.flatMap(field => [
      ...flows[field].map((_, step) => flowLink(field, step)),
      ...projects[field].steps.map((_, step) => stageLink(field, step)),
    ]),
  ]
}
