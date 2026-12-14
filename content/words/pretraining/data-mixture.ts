import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Data Mixture",
    meaning: "Relative sampling weights of different training sources.",
    prompt: "Sample web, books and code at 6:3:1 in {target}. Verify the realized mix by token count rather than document count.",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  zh: {
    name: "数据配比",
    meaning: "训练时不同来源数据的采样比例。",
    prompt: "用 {target} 按 6:3:1 混合网页、书籍和代码。文档长度不一，按实际读入的词元数验收比例。",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  ja: {
    name: "データ混合比",
    meaning: "訓練元ごとの抽出比率です。",
    prompt: "{target} でウェブ、書籍、コードを 6:3:1 で混ぜトークン数で検証してください。",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  es: {
    name: "Mezcla de datos",
    meaning: "Proporciones de muestreo de las fuentes.",
    prompt: "Mezcla web, libros y código 6:3:1 en {target} y comprueba las proporciones por tokens.",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  ko: {
    name: "데이터 혼합 비율",
    meaning: "출처별 학습 데이터 추출 비율이에요.",
    prompt: "{target}로 웹, 책, 코드를 6:3:1로 섞고 토큰 수로 확인해 주세요.",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  fr: {
    name: "Mélange de données",
    meaning: "Proportions d’échantillonnage des sources.",
    prompt: "Mélange web, livres et code à 6:3:1 en {target} et vérifie les proportions par tokens.",
    task: "10,000 tokens × [60%, 30%, 10%]",
  },
  tags: "llm python 预训练 大模型 sampling ratio 配比",
  related: ['corpus', 'deduplication', 'bpe'],
  demo: () => {
    return [0.6, 0.3, 0.1].map(ratio => ratio * 10000)
  },
  expected: [6000,3000,1000],
} satisfies WordDefinition
