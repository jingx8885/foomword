import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 47,
  en: {
    name: "Entropy",
    meaning: "Shannon entropy measures the average uncertainty of an outcome under a probability distribution.",
    prompt: "Compare label diversity across {target} datasets in bits. Skip zero-probability terms and verify a single-class set has zero entropy.",
    task: "Compute Shannon entropy in bits for probabilities [0.5,0.25,0.25,0], treating a zero-probability contribution as zero",
  },
  zh: {
    name: "信息熵",
    meaning: "香农熵衡量一个概率分布中结果的平均不确定性。",
    prompt: "用 {target} 算各数据集标签的信息熵，单位用比特。跳过概率为零的项，只有一个类别时结果应为零。",
    task: "计算概率 [0.5,0.25,0.25,0] 的香农熵，单位为比特，零概率项的贡献为零",
  },
  ja: {
    name: "情報エントロピー",
    meaning: "シャノンエントロピーは確率分布における結果の平均的な不確かさを表します。",
    prompt: "{target} で 0 確率を除きビット単位のエントロピーを求め、単一分類で 0 を確認してください。",
    task: "確率 [0.5,0.25,0.25,0] のシャノンエントロピーをビット単位で求め、確率 0 の項は 0 として",
  },
  es: {
    name: "Entropía",
    meaning: "La entropía de Shannon mide la incertidumbre media de un resultado bajo una distribución de probabilidad.",
    prompt: "En {target} calcula entropía en bits sin términos nulos y prueba una sola clase.",
    task: "Calcula la entropía de Shannon en bits para [0.5,0.25,0.25,0] tomando como cero el término de probabilidad nula",
  },
  ko: {
    name: "정보 엔트로피",
    meaning: "섀넌 엔트로피는 확률 분포에서 결과가 평균적으로 얼마나 불확실한지 측정합니다.",
    prompt: "{target}에서 확률 0은 제외하고 비트 단위 엔트로피를 구해 단일 클래스에서 0인지 확인해 주세요.",
    task: "확률 [0.5,0.25,0.25,0]의 섀넌 엔트로피를 비트로 구하고 확률 0인 항은 0으로 처리해 줘",
  },
  fr: {
    name: "Entropie",
    meaning: "L’entropie de Shannon mesure l’incertitude moyenne du résultat pour une distribution de probabilités.",
    prompt: "En {target} calcule l’entropie en bits hors probabilités nulles et teste une seule classe.",
    task: "Calcule l’entropie de Shannon en bits de [0.5,0.25,0.25,0] avec une contribution nulle pour la probabilité zéro",
  },
  tags: "Python SciPy ML information theory Shannon uncertainty",
  related: ['logarithm', 'decibel', 'root-mean-square'],
  demo: () => [0.5, 0.25, 0.25, 0].reduce((bits, probability) =>
    probability === 0 ? bits : bits - probability * Math.log2(probability), 0),
  expected: 1.5,
} satisfies WordDefinition
