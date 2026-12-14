export const languages = {
  en: 'English',
  zh: '简体中文',
  ja: '日本語',
  es: 'Español',
  ko: '한국어',
  fr: 'Français',
}

export type Language = keyof typeof languages
export const locales = Object.keys(languages) as Language[]
export const fields = ['programming', 'games', 'systems', 'math', 'decompilation', 'hardware'] as const
export type Field = typeof fields[number]
export const targets = ['JavaScript', 'Python', 'TypeScript', 'C', 'C++', 'C#', 'Rust', 'Go', 'Java', 'Swift', 'Kotlin', 'PHP', 'Ruby', 'Lua', 'GDScript', 'R', 'Julia', 'Dart']

export function validWordId(id: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) && !['flow', 'projects', 'words', 'saved'].includes(id)
}
