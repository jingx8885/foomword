import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 1,
  en: {
    name: "Debounce",
    meaning: "Wait for a pause in typing before running a search. Each keystroke restarts the delay.",
    prompt: "The {target} search box fires on every keystroke. Debounce for {input} ms after the last edit, cancel pending work when cleared and never let an old response replace newer results.",
    task: "Simulate keystrokes at 0, 80, 160 and 500 ms and return search times after {input} ms of silence",
  },
  zh: {
    name: "防抖",
    meaning: "等用户停止打字后再搜索。每次按键都会重新计时。",
    prompt: "{target} 搜索框每敲一个字都在发请求。停下来 {input} 毫秒再查，清空时取消待执行的搜索。旧请求就算晚回来，也不能盖掉新结果。",
    task: "模拟 0、80、160、500 毫秒时的按键，每次静默 {input} 毫秒后搜索，返回搜索时刻",
  },
  ja: {
    name: "デバウンス",
    meaning: "入力が止まるまで検索を待ちます。キーを押すたびに待ち時間をリセットします。",
    prompt: "{target} の検索を最後の入力から {input} ms 後に実行し、クリア時に予約を取り消し、古い応答で新しい結果を上書きしないでください。",
    task: "0、80、160、500 ms にキーを押し、入力が {input} ms 途切れるたびに検索する時刻を返す",
  },
  es: {
    name: "Antirrebote",
    meaning: "La búsqueda se ejecuta tras una pausa. Cada pulsación reinicia la espera.",
    prompt: "En {target} espera {input} ms tras la última tecla, cancela la búsqueda al borrar y evita que respuestas antiguas reemplacen las nuevas.",
    task: "Simula pulsaciones a los 0, 80, 160 y 500 ms y devuelve los instantes de búsqueda tras {input} ms sin pulsaciones",
  },
  ko: {
    name: "디바운스",
    meaning: "입력이 멈추면 검색합니다. 키를 누를 때마다 대기 시간이 초기화됩니다.",
    prompt: "{target} 검색은 마지막 입력 {input}ms 뒤에 실행하고 지우면 취소해 주세요. 늦은 응답이 최신 결과를 덮지 않게 해 주세요.",
    task: "0, 80, 160, 500ms에 키를 눌렀을 때 입력이 {input}ms 끊길 때마다 검색하는 시각을 반환해 줘",
  },
  fr: {
    name: "Anti-rebond",
    meaning: "La recherche attend une pause de saisie. Chaque frappe relance le délai.",
    prompt: "En {target} lance la recherche {input} ms après la dernière frappe, annule à l’effacement et ignore les anciennes réponses tardives.",
    task: "Simule des frappes à 0, 80, 160 et 500 ms et renvoie les instants de recherche après {input} ms sans frappe",
  },
  tags: "JavaScript TypeScript React Vue search input timer frontend",
  related: ['throttle', 'button-debouncing'],
  trial: {
    variable: "delay (ms)",
    initial: 200,
    alternatives: {"50":[50,130,210,550],"400":[900]},
  },
  effect: [
    "4 keystrokes → {count} searches. Sent at {value} ms after typing began.",
    "敲了 4 次键，实际搜索 {count} 次。以第一次按键为起点，发出时刻为 {value} ms。",
    "4 回の入力で検索は {count} 回。最初の入力から {value} ms に送信。",
    "4 pulsaciones → {count} búsquedas. Envíos a los {value} ms.",
    "키 입력 4회 → 검색 {count}회. 첫 입력 후 {value} ms에 전송합니다.",
    "4 frappes → {count} recherches. Envoi à {value} ms après la première frappe.",
  ],
  demo: (delay = 200) => {
    const keys = [0, 80, 160, 500]
    return keys.map(time => time + delay)
      .filter((due, index) => due <= (keys[index + 1] ?? Infinity))
  },
  expected: [360, 700],
} satisfies WordDefinition
