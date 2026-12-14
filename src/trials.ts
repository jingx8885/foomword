import type { Word } from './dictionary'

export function variant(entry: Word, input?: number) {
  const trial = entry.trial
  if (!trial || input === undefined || input === trial.initial) return entry
  return {
    ...entry,
    expected: trial.alternatives[input],
    demo: () => entry.demo(input),
    source: entry.source.replace(/example\(\)(?=\);$|\.then\(console\.log\);$)/, `example(${input})`),
  }
}
