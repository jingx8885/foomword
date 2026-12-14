import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Data Parallelism",
    meaning: "Model replicas train on separate data and synchronize gradients.",
    prompt: "Our {target} workers read identical samples. Partition the shuffled IDs by rank and verify full coverage without duplicates in a divisible batch.",
    task: "IDs = 0…5 · rank = id % 2",
  },
  zh: {
    name: "数据并行",
    meaning: "多个模型副本各自处理不同数据，再同步梯度。",
    prompt: "{target} 多卡训练每张卡都读到了同一批数据。打乱后按 rank 切分，拿能整除的批次确认没有重复和遗漏。",
    task: "IDs = 0…5 · rank = id % 2",
  },
  ja: {
    name: "データ並列",
    meaning: "各モデルが別のデータを処理し勾配を同期します。",
    prompt: "{target} でシャッフル後にランク分割し、割り切れるバッチで重複と漏れを確認してください。",
    task: "IDs = 0…5 · rank = id % 2",
  },
  es: {
    name: "Paralelismo de datos",
    meaning: "Réplicas procesan datos distintos y sincronizan gradientes.",
    prompt: "Reparte identificadores mezclados por rango en {target} y verifica cobertura sin duplicados en un lote divisible.",
    task: "IDs = 0…5 · rank = id % 2",
  },
  ko: {
    name: "데이터 병렬화",
    meaning: "모델 복제본이 다른 데이터를 처리하고 기울기를 동기화해요.",
    prompt: "{target}에서 섞은 ID를 랭크로 나누고 나누어떨어지는 배치의 누락과 중복을 검사해 주세요.",
    task: "IDs = 0…5 · rank = id % 2",
  },
  fr: {
    name: "Parallélisme de données",
    meaning: "Les répliques traitent des exemples distincts et synchronisent les gradients.",
    prompt: "Répartis les ID mélangés par rang en {target} et contrôle les doublons et omissions sur un lot divisible.",
    task: "IDs = 0…5 · rank = id % 2",
  },
  tags: "llm python 预训练 大模型 dp ddp allreduce replica 数据并行",
  related: ['gradient-accumulation', 'mixed-precision', 'gradient-clipping'],
  demo: () => {
    const ids = [0,1,2,3,4,5]
    return [0,1].map(rank => ids.filter(id => id % 2 === rank))
  },
  expected: [[0,2,4],[1,3,5]],
} satisfies WordDefinition
