import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Buffer",
    meaning: "Temporary storage that bridges different read and processing sizes.",
    prompt: "Our {target} log reader loses lines split across reads. Buffer incomplete tails and emit only complete lines until the next chunk arrives.",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  zh: {
    name: "缓冲区",
    meaning: "暂存数据，协调读取和处理时大小或速度的差异。",
    prompt: "{target} 日志读取器碰到一行跨两次读取就丢字。把没读完的尾巴放进缓冲区，下一块来了再拼，只输出完整行。",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  ja: {
    name: "バッファ",
    meaning: "読み込みと処理の差を吸収する一時領域です。",
    prompt: "{target} のログで途中の行を保持し、次の塊と結合して完全な行だけ出してください。",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  es: {
    name: "Búfer",
    meaning: "Memoria temporal que compensa diferencias de lectura y procesamiento.",
    prompt: "En {target} guarda la cola incompleta del registro y emite solo líneas completas tras unir fragmentos.",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  ko: {
    name: "버퍼",
    meaning: "읽기와 처리 단위 차이를 메우는 임시 저장소예요.",
    prompt: "{target} 로그의 미완성 줄을 보관해 다음 조각과 합치고 완전한 줄만 출력해 주세요.",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  fr: {
    name: "Tampon",
    meaning: "Stockage temporaire entre lecture et traitement.",
    prompt: "Garde les fins de ligne incomplètes en {target} et émets les lignes entières après assemblage.",
    task: "[\"ab\", \"c\\\\nde\", \"f\\\\nxy\"] → lines + pending",
  },
  tags: "io bytes chunk c rust 缓冲区",
  related: ['file-descriptor', 'system-call', 'ring-buffer'],
  demo: () => {
    const chunks = ['ab','c\nde','f\nxy']
    const parts = chunks.join('').split('\n')
    const pending = parts.pop()
    return {lines:parts,pending}
  },
  expected: {lines:['abc','def'],pending:'xy'},
} satisfies WordDefinition
