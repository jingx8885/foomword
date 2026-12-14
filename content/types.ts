import type { Field, Language } from '../src/data/word'

type Translation = { name: string, meaning: string, prompt: string, task: string }

export type WordDefinition = {
  phase: 1 | 2 | 3 | 4 | 5
  phaseOrder?: number
  order?: number
  en: Translation
  tags: string
  related: string[]
  demo: (input?: number) => unknown
  expected: unknown
  effect?: Copy
  deliverable?: Copy
  trial?: {
    variable: string
    initial: number
    alternatives: Record<number, unknown>
  }
} & Partial<Record<Language, Translation>>

export type Copy = [en: string, zh: string, ja: string, es: string, ko: string, fr: string]
export type VideoDefinition = Pick<WordDefinition, 'phase' | 'tags' | 'related' | 'order' | 'phaseOrder'> & {
  name: Copy
  meaning: Copy
  cue: Copy
}
type Term = [id: string, use: Copy]

export type Phase = { title: Copy, task: Copy, core: string[] }

export type Project = {
  field: Field
  title: Copy
  goal: Copy
  control: Copy
  cases: { label: string, expected: string[] }[]
  steps: { title: Copy, task: Copy, terms: [Term, Term] }[]
  run: (input: string) => string[]
}
