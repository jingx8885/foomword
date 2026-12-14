import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 18,
  en: {
    name: "Static Single Assignment",
    meaning: "Every assignment introduces a fresh version of a variable so its source is unambiguous.",
    prompt: "Version each assignment in the {target} calculator trace. Keep independent counters per variable and update reads to the latest version.",
    task: "Version the writes [sum,count,sum,sum] independently per name with suffixes _1, _2 and so on",
  },
  zh: {
    name: "静态单赋值",
    meaning: "每次赋值都产生一个新的变量版本，使每个值的来源清晰可辨。",
    prompt: "{target} 计算轨迹里每次赋值都标版本号。各变量独立编号，读取指向最近的版本。",
    task: "为写入序列 [sum,count,sum,sum] 分别按变量名添加 _1、_2 等递增后缀",
  },
  ja: {
    name: "静的単一代入",
    meaning: "代入ごとに変数の新しい版を作り、値の出所を明確にします。",
    prompt: "{target} で変数ごとに代入を版付けし最新の版を参照してください。",
    task: "[sum,count,sum,sum] の各書き込みに変数別に _1, _2 と連番を付けて",
  },
  es: {
    name: "Asignación estática única",
    meaning: "Cada asignación crea una versión nueva de la variable para identificar el origen del valor.",
    prompt: "En {target} numera asignaciones por variable y lee la última versión.",
    task: "Numera las escrituras [sum,count,sum,sum] por nombre con sufijos _1, _2 y así sucesivamente",
  },
  ko: {
    name: "정적 단일 대입",
    meaning: "대입마다 새 버전을 만들어 각 값의 출처를 명확히 합니다.",
    prompt: "{target}에서 변수별 할당 버전을 매기고 최신 버전을 참조해 주세요.",
    task: "[sum,count,sum,sum] 쓰기에 변수별로 _1, _2와 같이 일련번호를 붙여 줘",
  },
  fr: {
    name: "Affectation statique unique",
    meaning: "Chaque affectation crée une nouvelle version de la variable pour identifier la source de la valeur.",
    prompt: "En {target} numérote les affectations par variable et lis la dernière version.",
    task: "Numérote les écritures [sum,count,sum,sum] par nom avec les suffixes _1, _2 et ainsi de suite",
  },
  tags: "SSA IR LLVM Rust Go compiler",
  related: ['phi-node', 'def-use-chain', 'liveness-analysis'],
  demo: () => {
    const versions = new Map<string, number>()
    return ['sum', 'count', 'sum', 'sum'].map(name => {
      const version = (versions.get(name) ?? 0) + 1
      versions.set(name, version)
      return `${name}_${version}`
    })
  },
  expected: ['sum_1', 'count_1', 'sum_2', 'sum_3'],
} satisfies WordDefinition
