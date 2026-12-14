import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 1,
  en: {
    name: "Debounce",
    meaning: "Wait for a pause in typing before running a search. Each keystroke restarts the delay.",
    task: "Simulate keystrokes at 0, 80, 160 and 500 ms and return search times after 200 ms of silence",
  },
  zh: {
    name: "防抖",
    meaning: "等用户停止打字后再搜索。每次按键都会重新计时。",
    task: "模拟 0、80、160、500 毫秒时的按键，每次静默 200 毫秒后搜索，返回搜索时刻",
  },
  ja: {
    name: "デバウンス",
    meaning: "入力が止まるまで検索を待ちます。キーを押すたびに待ち時間をリセットします。",
    task: "0、80、160、500 ms にキーを押し、入力が 200 ms 途切れるたびに検索する時刻を返す",
  },
  es: {
    name: "Antirrebote",
    meaning: "La búsqueda se ejecuta tras una pausa. Cada pulsación reinicia la espera.",
    task: "Simula pulsaciones a los 0, 80, 160 y 500 ms y devuelve los instantes de búsqueda tras 200 ms sin pulsaciones",
  },
  ko: {
    name: "디바운스",
    meaning: "입력이 멈추면 검색합니다. 키를 누를 때마다 대기 시간이 초기화됩니다.",
    task: "0, 80, 160, 500ms에 키를 눌렀을 때 입력이 200ms 끊길 때마다 검색하는 시각을 반환해 줘",
  },
  fr: {
    name: "Anti-rebond",
    meaning: "La recherche attend une pause de saisie. Chaque frappe relance le délai.",
    task: "Simule des frappes à 0, 80, 160 et 500 ms et renvoie les instants de recherche après 200 ms sans frappe",
  },
  tags: "JavaScript TypeScript React Vue search input timer frontend",
  related: ['throttle', 'button-debouncing'],
  trial: {
    variable: "delay (ms)",
    initial: 200,
    alternatives: {"50":[50,130,210,550],"400":[900]},
  },
  demo: (delay = 200) => {
    const keys = [0, 80, 160, 500]
    return keys.map(time => time + delay)
      .filter((due, index) => due <= (keys[index + 1] ?? Infinity))
  },
  expected: [360, 700],
} satisfies WordDefinition
