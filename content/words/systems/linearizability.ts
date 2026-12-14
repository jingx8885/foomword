import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 39,
  en: {
    name: "Linearizability",
    meaning: "Each operation appears to take effect at one instant between its call and its return, respecting real-time order.",
    prompt: "Check the {target} register history against real-time order. A read started after a completed write must not return the previous value if no other write intervenes.",
    task: "A register starts at 0. Its only write sets 1 between times 2 and 5. A read starts at 6 and returns 0. Is this history linearizable?",
  },
  zh: {
    name: "线性一致性",
    meaning: "每次操作看起来都在调用与返回之间的某一瞬间生效，并遵循实际时间顺序。",
    prompt: "帮我核对 {target} 寄存器的并发记录。一次写入已经完成，后面没有其他写入时，新开始的读不能再返回旧值。",
    task: "寄存器初值为 0，唯一一次写入从时刻 2 到 5 将其改为 1。时刻 6 开始的一次读取返回 0。判断这段历史是否符合线性一致性",
  },
  ja: {
    name: "線形化可能性",
    meaning: "各操作が呼び出しから応答までのある瞬間に実行されたように見え、実時間の順序を守ります。",
    prompt: "{target} の履歴で書込完了後に始まる読取が古い値を返さないか確認してください。",
    task: "初期値 0 のレジスターに時刻 2 から 5 までの唯一の書き込みで 1 を設定し、時刻 6 に始めた読み取りが 0 を返した。この履歴が線形化可能か判定して",
  },
  es: {
    name: "Linealizabilidad",
    meaning: "Cada operación parece ocurrir en un instante entre su llamada y su retorno, respetando el orden temporal real.",
    prompt: "En {target} revisa que una lectura posterior a la única escritura terminada no devuelva el valor antiguo.",
    task: "Un registro parte de 0. La única escritura fija 1 entre los tiempos 2 y 5. Una lectura iniciada en 6 devuelve 0. Determina si el historial es linealizable",
  },
  ko: {
    name: "선형화 가능성",
    meaning: "각 연산이 호출과 반환 사이의 한순간에 일어난 것처럼 보이며 실제 시간 순서를 지킵니다.",
    prompt: "{target} 기록에서 유일한 쓰기 완료 뒤 시작한 읽기가 옛 값을 주지 않는지 확인해 주세요.",
    task: "초기값 0인 레지스터에 시각 2부터 5까지 단 한 번 1을 썼어. 시각 6에 시작한 읽기에서 0을 반환한 기록이 선형화 가능한지 판정해 줘",
  },
  fr: {
    name: "Linéarisabilité",
    meaning: "Chaque opération semble avoir lieu à un instant entre son appel et son retour en respectant l’ordre temporel réel.",
    prompt: "En {target} vérifie qu’après l’unique écriture terminée une nouvelle lecture ne renvoie pas l’ancienne valeur.",
    task: "Un registre vaut 0 au départ. Son unique écriture fixe 1 entre les instants 2 et 5. Une lecture commencée à 6 renvoie 0. Vérifie si cet historique est linéarisable",
  },
  tags: "concurrency distributed systems atomic consistency register storage",
  related: ['eventual-consistency', 'transaction'],
  demo: () => {
    const initial = 0
    const write = { start: 2, end: 5, value: 1 }
    const read = { start: 6, value: 0 }
    const allowed = read.start > write.end ? [write.value] : [initial, write.value]
    return allowed.includes(read.value)
  },
  expected: false,
} satisfies WordDefinition
