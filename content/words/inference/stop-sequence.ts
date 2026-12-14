import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Stop Sequence",
    meaning: "A token or text sequence that ends generation when matched.",
    prompt: "Our {target} stream leaks the end marker when it spans chunks. Buffer candidate suffixes and stop before emitting any part of the marker.",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  zh: {
    name: "停止序列",
    meaning: "生成时遇到指定的一串词元或文本就停止输出。",
    prompt: "{target} 流式接口遇到跨分片的结束标记会把它漏给用户。缓存可能匹配的尾部，确认结束时标记的任何部分都别发出去。",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  ja: {
    name: "停止シーケンス",
    meaning: "指定の並びに一致した時点で生成を終えます。",
    prompt: "{target} の配信で分割された終了記号が漏れます。末尾の候補を保留し、記号を表示せず終了してください。",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  es: {
    name: "Secuencia de parada",
    meaning: "Secuencia de tokens o texto que detiene la generación.",
    prompt: "El flujo en {target} muestra el marcador si llega por partes. Retén los sufijos candidatos hasta poder ocultar el marcador completo.",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  ko: {
    name: "종료 시퀀스",
    meaning: "특정 토큰이나 문자열을 만나면 생성을 멈춰요.",
    prompt: "{target} 스트림에서 종료 표시가 조각에 걸치면 노출돼요. 후보 접미사를 보관해 한 글자도 전송되지 않게 해 주세요.",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  fr: {
    name: "Séquence d’arrêt",
    meaning: "Suite de tokens ou texte qui termine la génération.",
    prompt: "En {target}, le marqueur final fuit quand il est fractionné. Garde les suffixes possibles en attente pour ne rien afficher du marqueur.",
    task: "[\"hello<\", \"end\", \">tail\"] · stop = \"<end>\"",
  },
  tags: "llm python 推理引擎 大模型 eos stop token streaming 停止序列",
  related: ['decode', 'logits', 'temperature'],
  demo: () => {
    const chunks = ['hello<', 'end', '>tail']
    return chunks.join('').split('<end>')[0]
  },
  expected: 'hello',
} satisfies WordDefinition
