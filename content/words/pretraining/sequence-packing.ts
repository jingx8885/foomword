import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Sequence Packing",
    meaning: "Pack multiple examples into token windows to reduce unused space.",
    prompt: "Our {target} batches waste half their space on padding. Pack short documents with EOS boundaries, carry the remainder forward and assert no tokens disappear.",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  zh: {
    name: "序列打包",
    meaning: "将多条样本装入词元窗口，减少填充浪费。",
    prompt: "{target} 训练批次一半都是填充。用 EOS 隔开短文档打包，尾部留给下个窗口，统计打包前后词元数防止丢数据。",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  ja: {
    name: "系列パッキング",
    meaning: "複数の系列を詰めて余白を減らします。",
    prompt: "{target} で短文を EOS で区切って詰め、余りを次へ送りトークンの欠落を確認してください。",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  es: {
    name: "Empaquetado de secuencias",
    meaning: "Agrupa ejemplos para reducir relleno.",
    prompt: "Empaqueta textos cortos con EOS en {target}, conserva el sobrante y comprueba que no falten tokens.",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  ko: {
    name: "시퀀스 패킹",
    meaning: "여러 샘플을 묶어 패딩을 줄여요.",
    prompt: "{target}로 짧은 글을 EOS로 구분해 묶고 나머지를 넘겨 토큰 누락을 검사해 주세요.",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  fr: {
    name: "Regroupement de séquences",
    meaning: "Regroupe les exemples pour limiter le remplissage.",
    prompt: "Regroupe les textes courts avec EOS en {target}, reporte le reste et vérifie le nombre de tokens.",
    task: "[[4,5],[6],[7,8]] · EOS = 0 · length = 4",
  },
  tags: "llm python 预训练 大模型 padding eos packing 序列打包",
  related: ['corpus', 'deduplication', 'data-mixture'],
  demo: () => {
    const documents = [[4,5],[6],[7,8]]
    const tokens = documents.flatMap(doc => [...doc, 0])
    return [tokens.slice(0,4), tokens.slice(4)]
  },
  expected: [[4,5,0,6],[0,7,8,0]],
} satisfies WordDefinition
