import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Decode",
    meaning: "Generate subsequent tokens from the growing context, usually reusing cached keys and values.",
    prompt: "The second token diverges between our {target} streaming and offline paths. Trace position IDs, cache length and greedy choice after each decode step.",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  zh: {
    name: "解码",
    meaning: "根据不断增长的上下文生成后续词元，通常复用已缓存的键和值。",
    prompt: "{target} 服务流式和离线生成从第二个词元开始不一致。每步打印位置 ID、缓存长度和贪心选择，定位第一次偏差。",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  ja: {
    name: "デコード",
    meaning: "キャッシュを使いながら文脈に次のトークンを加えます。",
    prompt: "{target} の配信と一括生成で 2 語目から違います。各段階の位置 ID、キャッシュ長、貪欲選択を追跡してください。",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  es: {
    name: "Decodificación",
    meaning: "Genera tokens a partir del contexto creciente y suele reutilizar la caché.",
    prompt: "En {target} el segundo token difiere entre emisión y ejecución local. Traza posición, longitud de caché y elección voraz en cada paso.",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  ko: {
    name: "디코딩",
    meaning: "늘어나는 문맥과 캐시를 이용해 다음 토큰을 생성해요.",
    prompt: "{target} 스트리밍과 로컬 생성의 두 번째 토큰부터 달라요. 단계별 위치 ID, 캐시 길이, 탐욕 선택을 기록해 주세요.",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  fr: {
    name: "Décodage",
    meaning: "Génère les tokens suivants à partir du contexte et du cache.",
    prompt: "En {target}, le deuxième token diffère entre flux et traitement local. Trace positions, taille du cache et choix glouton à chaque étape.",
    task: "[5, 6] · greedy([0.2, 0.7, 0.1]) → append ID",
  },
  tags: "llm python 推理引擎 大模型 autoregressive generation sampling 自回归 解码",
  related: ['logits', 'temperature', 'top-k'],
  demo: () => {
    const context = [5, 6]
    const scores = [0.2, 0.7, 0.1]
    const next = scores.indexOf(Math.max(...scores))
    return [...context, next]
  },
  expected: [5,6,1],
} satisfies WordDefinition
