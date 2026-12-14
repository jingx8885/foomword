import { locales, type Field, type Language } from '../data/word'
import { byId } from '../dictionary'
import type { Copy, Project } from '../../content/types'
import programming from '../../content/projects/programming'
import games from '../../content/projects/games'
import systems from '../../content/projects/systems'
import math from '../../content/projects/math'
import decompilation from '../../content/projects/decompilation'
import hardware from '../../content/projects/hardware'

export const projects: Record<Field, Project> = { programming, games, systems, math, decompilation, hardware }

export type Progress = Partial<Record<Field, { completed: number[], step: number, input: number }>>

export function projectWords(project: Project) {
  return project.steps.flatMap(stage => stage.terms.map(([id]) => byId.get(id)!))
}

export function local(copy: Copy, lang: Language, input = '') {
  return copy[locales.indexOf(lang)].replaceAll('{input}', input)
}

export function projectPrompt(project: Project, lang: Language, target: string, input: string, step: number) {
  const instruction: Copy = [
    `Build a runnable simulation in ${target}. Print each stage’s result and explain how its two concepts work together.`,
    `用 ${target} 写一个可运行的模拟，输出每一步的结果，说明两个术语在这一步如何配合。`,
    `${target} で実行可能なシミュレーションを作り、各段階の結果を出力し、2 つの用語の関係を説明してください。`,
    `Crea una simulación ejecutable en ${target}. Muestra cada resultado y explica cómo se combinan los dos conceptos en cada paso.`,
    `${target}로 실행할 수 있는 시뮬레이션을 만들어 각 단계의 결과를 출력하고 두 개념이 어떻게 연결되는지 설명해 주세요.`,
    `Écris une simulation exécutable en ${target}. Affiche chaque résultat et explique le lien entre les deux notions à chaque étape.`,
  ]
  const expected = project.cases.find(item => item.label === input)!.expected
  const stages = project.steps.slice(0, step + 1).map((stage, index) => {
    const terms = stage.terms.map(([id]) => byId.get(id)!.name.en).join(' + ')
    return `${index + 1}. ${terms} — ${local(stage.task, lang, input)}\n   ${input} → ${expected[index]}`
  })
  return [local(project.title, lang), local(instruction, lang), ...stages].join('\n')
}

export function projectDestination(field: Field, progress: Progress) {
  const state = progress[field]
  const total = projects[field].steps.length
  return state?.completed.length === total ? total : state?.step ?? 0
}
