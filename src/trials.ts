import type { CodeWord } from './dictionary'
import { locales, type Language } from './data/word'

export function effectFor(entry: CodeWord, lang: Language, output: string, input?: number) {
  const template = entry.effect?.[locales.indexOf(lang)]
  if (!template) return
  const value = JSON.parse(output)
  const parts: Record<string, unknown> = {
    ...value,
    value: Array.isArray(value) ? value.join(', ') : value,
    input: input ?? entry.trial?.initial,
    count: value?.length,
    passed: Array.isArray(value) ? value.filter(item => item === true).length : undefined,
  }
  return template.replace(/\{(\w+)\}/g, (_, key) => String(parts[key]))
}

export function variant(entry: CodeWord, input?: number) {
  const trial = entry.trial
  if (!trial || input === undefined || input === trial.initial) return entry
  return {
    ...entry,
    expected: trial.alternatives[input],
    demo: () => entry.demo(input),
    source: entry.source.replace(/example\(\)(?=\);$|\.then\(console\.log\);$)/, `example(${input})`),
  }
}
