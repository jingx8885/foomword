import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 12,
  order: 32,
  en: {
    name: "Enum Recovery",
    meaning: "Replace recurring numeric states with meaningful symbolic names inferred from their use.",
    task: "Label states [1,0,2,1] using 0=IDLE, 1=PLAY, 2=PAUSE",
  },
  zh: {
    name: "枚举恢复",
    meaning: "根据反复出现的数字状态的用途，为其恢复有意义的符号名称。",
    task: "用 0=IDLE、1=PLAY、2=PAUSE 给状态 [1,0,2,1] 添加名称",
  },
  ja: {
    name: "列挙型の復元",
    meaning: "繰り返す状態番号に用途を表す名前を付けます。",
    task: "0=IDLE, 1=PLAY, 2=PAUSE として状態 [1,0,2,1] を名前に変換して",
  },
  es: {
    name: "Recuperación de enumeraciones",
    meaning: "Asigna nombres significativos a estados numéricos recurrentes según su uso.",
    task: "Etiqueta [1,0,2,1] con 0=IDLE, 1=PLAY, 2=PAUSE",
  },
  ko: {
    name: "열거형 복원",
    meaning: "반복되는 숫자 상태에 용도를 나타내는 이름을 붙입니다.",
    task: "0=IDLE, 1=PLAY, 2=PAUSE를 사용해 상태 [1,0,2,1]을 이름으로 바꿔 줘",
  },
  fr: {
    name: "Reconstruction d’énumérations",
    meaning: "On donne aux états numériques récurrents des noms qui reflètent leur usage.",
    task: "Nomme les états [1,0,2,1] avec 0=IDLE, 1=PLAY, 2=PAUSE",
  },
  tags: "enum constants C C++ Java TypeScript",
  related: ['type-recovery', 'function-signature', 'structure-recovery', 'array-stride'],
  demo: () => {
    const labels = ['IDLE', 'PLAY', 'PAUSE']
    return [1, 0, 2, 1].map(state => labels[state])
  },
  expected: ['PLAY', 'IDLE', 'PAUSE', 'PLAY'],
} satisfies WordDefinition
