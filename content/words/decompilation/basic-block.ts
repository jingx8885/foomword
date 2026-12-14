import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 10,
  en: {
    name: "Basic Block",
    meaning: "A straight run of instructions has one entry and only branches or exits at its end.",
    prompt: "In the {target} lesson viewer, split the sample at branches and their targets. Label each basic block by its first instruction.",
    task: "Split [LOAD,TEST,BR,ADD,RET] into blocks. BR and RET end blocks and there are no other entries",
  },
  zh: {
    name: "基本块",
    meaning: "一段顺序执行的指令，只有一个入口，仅在末尾跳转或退出。",
    prompt: "{target} 教学查看器按跳转和目标位置划分基本块。每个块用第一条指令的位置编号。",
    task: "将 [LOAD,TEST,BR,ADD,RET] 切分成基本块，BR 和 RET 结束当前块，无其他入口",
  },
  ja: {
    name: "基本ブロック",
    meaning: "入口は一つで末尾でのみ分岐や終了が起こる命令列です。",
    prompt: "{target} の教材を分岐と行き先で区切り、先頭位置でブロック名を付けてください。",
    task: "[LOAD,TEST,BR,ADD,RET] を BR と RET で終わるブロックに分けて。他の入口はないものとする",
  },
  es: {
    name: "Bloque básico",
    meaning: "Una secuencia tiene una única entrada y solo puede saltar o salir al final.",
    prompt: "En {target} divide la lección en bloques en las ramas y destinos y usa la primera posición como etiqueta.",
    task: "Divide [LOAD,TEST,BR,ADD,RET] en bloques que terminan en BR o RET, sin otras entradas",
  },
  ko: {
    name: "기본 블록",
    meaning: "진입점이 하나이고 끝에서만 분기하거나 종료하는 명령어 묶음입니다.",
    prompt: "{target} 교재에서 분기와 목적지를 기준으로 블록을 나누고 시작 위치로 표시해 주세요.",
    task: "다른 진입점이 없을 때 [LOAD,TEST,BR,ADD,RET]를 BR과 RET에서 끝나는 블록으로 나눠 줘",
  },
  fr: {
    name: "Bloc de base",
    meaning: "Une suite d’instructions possède une seule entrée et ne bifurque ou ne sort qu’à la fin.",
    prompt: "En {target} découpe les blocs de la leçon aux branches et cibles et nomme-les par position initiale.",
    task: "Découpe [LOAD,TEST,BR,ADD,RET] en blocs se terminant par BR ou RET, sans autre entrée",
  },
  tags: "CFG LLVM terminator Assembly C",
  related: ['control-flow-graph', 'conditional-branch', 'control-flow-structuring'],
  demo: () => {
    const blocks: string[][] = []
    let current: string[] = []
    for (const name of ['LOAD', 'TEST', 'BR', 'ADD', 'RET']) {
      current.push(name)
      if (['BR', 'RET'].includes(name)) {
        blocks.push(current)
        current = []
      }
    }
    return blocks
  },
  expected: [['LOAD', 'TEST', 'BR'], ['ADD', 'RET']],
} satisfies WordDefinition
