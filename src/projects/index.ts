import { locales, type Field, type Language } from '../data/word'
import { byId } from '../dictionary'
import type { Copy, Project } from '../../content/types'
import programming from '../../content/projects/programming'
import games from '../../content/projects/games'
import systems from '../../content/projects/systems'
import math from '../../content/projects/math'
import decompilation from '../../content/projects/decompilation'
import hardware from '../../content/projects/hardware'
import cuda from '../../content/projects/cuda'
import inference from '../../content/projects/inference'
import pretraining from '../../content/projects/pretraining'
import posttraining from '../../content/projects/posttraining'
import video from '../../content/projects/video'

export const projects: Record<Field, Project> = {
  programming, games, systems, math, decompilation, hardware, cuda, inference, pretraining, posttraining, video,
}

export type Progress = Partial<Record<Field, { completed: number[], step: number, input: number }>>

export function projectWords(project: Project) {
  return project.steps.flatMap(stage => stage.terms.map(([id]) => byId.get(id)!))
}

export function local(copy: Copy, lang: Language, input = '') {
  return copy[locales.indexOf(lang)].replaceAll('{input}', input)
}

export function projectPrompt(project: Project, lang: Language, target: string, input: string, step: number) {
  if (project.field === 'video') return project.steps.slice(0, step + 1).map(stage => local(stage.task, lang, input)).join('\n')
  const instruction: Copy = [
    `Build a reproducible simulator in ${target}. Take the input as a parameter and test each intermediate result against the examples. Report the first mismatch.`,
    `用 ${target} 写个能复现这条流程的模拟器。输入做成参数，按给出的样例逐步写断言，出错时告诉我最先在哪一步出现偏差。`,
    `${target} で再現可能なシミュレーターを作ってください。入力を引数にし、各段階の結果を例と照合して最初の不一致を報告してください。`,
    `Crea un simulador reproducible en ${target}. Recibe la entrada como parámetro, comprueba cada paso con los ejemplos e indica la primera discrepancia.`,
    `${target}로 재현 가능한 시뮬레이터를 만들어 주세요. 입력은 인자로 받고 예시와 각 단계의 결과를 비교해 처음 어긋난 단계를 알려 주세요.`,
    `Écris un simulateur reproductible en ${target}. Passe l’entrée en paramètre, teste chaque étape avec les exemples et signale le premier écart.`,
  ]
  const expected = project.cases.find(item => item.label === input)!.expected
  const acceptance = local(['Expected', '验收值', '期待値', 'Esperado', '예상값', 'Résultat attendu'], lang)
  const deliver = local([
    'Return runnable code and a run command for the steps listed below. Use expected values only in tests. Mark unrun tests explicitly.',
    '只实现下列步骤，给出能运行的代码和命令。验收值只用于测试，不能写死在实现中。未运行的测试请注明。',
    '以下の手順のみ実装し、コードと実行コマンドを示してください。期待値はテスト専用です。未実行なら明記してください。',
    'Implementa solo estos pasos. Incluye código y comando. Usa las salidas esperadas solo en pruebas e indica las no ejecutadas.',
    '아래 단계만 구현하고 코드와 실행 명령을 주세요. 예상값은 테스트에만 쓰고 실행하지 않은 테스트를 표시하세요.',
    'Implémente uniquement ces étapes. Fournis le code et la commande. Réserve les valeurs attendues aux tests et signale les tests non exécutés.',
  ], lang)
  const stages = project.steps.slice(0, step + 1).map((stage, index) => {
    const terms = stage.terms.map(([id]) => byId.get(id)!.name.en).join(' + ')
    return `${index + 1}. ${terms} — ${local(stage.task, lang, input)}\n   ${acceptance}: ${expected[index]}`
  })
  return [local(project.title, lang), local(project.goal, lang), local(instruction, lang), deliver,
    `${local(project.control, lang)}: ${input}`, ...stages].join('\n')
}

export function projectDestination(field: Field, progress: Progress) {
  const state = progress[field]
  const total = projects[field].steps.length
  return state?.completed.length === total ? total : state?.step ?? 0
}
