import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 46,
  en: {
    name: "Streaming",
    meaning: "Send data in chunks so the interface can show progress while the rest is still arriving.",
    prompt: "The {target} chat bubble shows only the last chunk. Append incoming fragments in order, render progressively and stop updating after cancellation.",
    task: "Simulate receiving chunks [\"Hel\",\"lo\",\"!\"] and return the full text visible after each chunk",
  },
  zh: {
    name: "流式输出",
    meaning: "分块发送数据，让界面在后续内容到达之前就能显示已有结果。",
    prompt: "{target} 聊天气泡只剩最后一段。按到达顺序追加片段，边收边显示，用户取消后别继续往气泡里写。",
    task: "模拟依次接收 [\"Hel\",\"lo\",\"!\"]，返回每个片段到达后界面显示的完整文本",
  },
  ja: {
    name: "ストリーミング",
    meaning: "データを分割送信して、残りが届く前から受信した内容を表示します。",
    prompt: "{target} のチャット断片を順に追記し、中止後は表示更新を止めてください。",
    task: "[\"Hel\",\"lo\",\"!\"] を順次受信する処理を模擬し、各回に表示される全文を返す",
  },
  es: {
    name: "Transmisión por partes",
    meaning: "Envía los datos por partes para mostrar lo recibido mientras llega el resto.",
    prompt: "En {target} concatena los fragmentos del chat al llegar y detén la actualización al cancelar.",
    task: "Simula la llegada de los fragmentos [\"Hel\",\"lo\",\"!\"] y devuelve el texto completo visible después de cada uno",
  },
  ko: {
    name: "스트리밍",
    meaning: "데이터를 조각으로 보내 나머지가 도착하는 동안 받은 내용을 먼저 보여 줍니다.",
    prompt: "{target}에서 채팅 조각을 순서대로 붙이고 취소 후 갱신을 중지해 주세요.",
    task: "[\"Hel\",\"lo\",\"!\"]를 순서대로 수신한다고 가정하고 조각마다 화면에 표시되는 전체 텍스트를 반환해 줘",
  },
  fr: {
    name: "Diffusion en continu",
    meaning: "Envoie les données par morceaux pour afficher ce qui est déjà arrivé en attendant la suite.",
    prompt: "En {target} ajoute les fragments du chat dans l’ordre et arrête les mises à jour après annulation.",
    task: "Simule la réception des fragments [\"Hel\",\"lo\",\"!\"] et renvoie le texte complet visible après chacun",
  },
  tags: "AI LLM SSE server sent events stream JavaScript fetch React chat",
  related: ['async-await', 'event-loop', 'non-blocking-i-o', 'websocket', 'client-side-prediction'],
  demo: () => {
    let visible = ''
    return ['Hel', 'lo', '!'].map(chunk => {
      visible += chunk
      return visible
    })
  },
  expected: ['Hel', 'Hello', 'Hello!'],
} satisfies WordDefinition
