import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Temperature",
    meaning: "A positive sampling temperature divides logits before softmax, changing distribution sharpness.",
    prompt: "Our {target} chat replies became repetitive. Compare top-token probability at three temperatures with the same logits and handle zero as a separate greedy mode.",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  zh: {
    name: "采样温度",
    meaning: "用正温度缩放原始分数，改变采样概率分布的集中程度。",
    prompt: "{target} 对话输出总是重复。固定同一组 logits，对比三档温度下最高概率词元的占比，温度为 0 时单独走贪心逻辑。",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  ja: {
    name: "温度",
    meaning: "正の温度でスコアを割り、確率分布の鋭さを変えます。",
    prompt: "{target} の応答が単調です。ロジットを固定し 3 種の温度で首位確率を比較し、0 は貪欲選択にしてください。",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  es: {
    name: "Temperatura",
    meaning: "Divide los logits para modificar la concentración de probabilidades.",
    prompt: "Las respuestas en {target} se repiten. Compara la probabilidad máxima con tres temperaturas sobre los mismos logits y trata cero como elección voraz.",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  ko: {
    name: "온도",
    meaning: "양수 온도로 로짓을 나눠 분포의 집중도를 조절해요.",
    prompt: "{target} 답변이 반복돼요. 같은 로짓에서 세 온도의 최고 확률을 비교하고 0은 탐욕 모드로 처리해 주세요.",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  fr: {
    name: "Température",
    meaning: "Divise les logits par une valeur positive pour ajuster la concentration.",
    prompt: "Les réponses en {target} se répètent. Compare la probabilité maximale à trois températures sur les mêmes logits et traite zéro en mode glouton.",
    task: "logits = [1, 0] · T = [0.5, 1, 2] · P(token 0)",
  },
  tags: "llm python 推理引擎 大模型 sampling diversity greedy randomness 温度 采样",
  related: ['decode', 'logits', 'top-k'],
  demo: () => {
    return [0.5, 1, 2].map(temperature => Number((1 / (1 + Math.exp(-1 / temperature))).toFixed(3)))
  },
  expected: [0.881,0.731,0.622],
} satisfies WordDefinition
