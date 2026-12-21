import { fields, type Field } from './data/word'
import { byId, type Word } from './dictionary'
import { flows } from './flows'
import { projects } from './projects/index'

export const stageLink = (field: Field, step: number) => `#projects/${field}/${step + 1}`
export const flowLink = (field: Field, step: number) => `#flow/${field}/${step + 1}`

type Route = {
  section: 'flow' | 'projects' | 'words' | 'research'
  project?: Field
  flow?: Field
  saved?: boolean
  step: number
  lesson?: Word
}

export function readRoute(hash: string, search = ''): Route {
  const [section, name, position, word] = hash.slice(1).split('/')
  const field = fields.find(item => item === name)
  const index = Math.max(0, (Number(position) || 1) - 1)
  const step = Number.isInteger(index) ? index : 0
  if (section === 'research') return { section, step: 0, lesson: byId.get(name) }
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
  if (route.section === 'research') return '#research'
  return route.saved ? '#saved' : '#words'
}
