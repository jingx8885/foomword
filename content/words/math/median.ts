import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 2,
  order: 20,
  en: {
    name: "Median",
    meaning: "Sort the values and take the middle one, averaging the middle pair for an even count.",
    prompt: "A few timeouts distort our latency report. Add median latency beside the mean in {target} and cover even-sized batches without reordering the original samples.",
    task: "Return the median latency in ms for [90,60,900,70]",
  },
  zh: {
    name: "中位数",
    meaning: "排序后取中间的数，若个数为偶数就取中间两数的平均值。",
    prompt: "少数超时把延迟报表的均值拉得很高。用 {target} 在旁边加一列中位数，补上偶数条样本的测试，原始记录顺序要保留。",
    task: "求延迟 [90,60,900,70] 毫秒的中位数",
  },
  ja: {
    name: "中央値",
    meaning: "並べ替えた値の中央を取ります。偶数個なら中央の 2 値を平均します。",
    prompt: "少数のタイムアウトで平均遅延が跳ねます。{target} で中央値も併記し、偶数件でも元のサンプル順が変わらないことをテストしてください。",
    task: "遅延 [90,60,900,70] ms の中央値を求めて",
  },
  es: {
    name: "Mediana",
    meaning: "Ordena los valores y toma el central. Si hay un número par, promedia los dos centrales.",
    prompt: "Unos pocos tiempos de espera disparan la media. Añade la mediana de latencia en {target} y prueba lotes pares sin alterar el orden de las muestras originales.",
    task: "Calcula la mediana de las latencias [90,60,900,70] en ms",
  },
  ko: {
    name: "중앙값",
    meaning: "정렬한 값 중 가운데 값을 취합니다. 개수가 짝수이면 가운데 두 값의 평균을 냅니다.",
    prompt: "일부 타임아웃이 평균 지연 시간을 끌어올려요. {target} 보고서에 중앙값을 추가하고 짝수 개 샘플에서도 원본 순서가 유지되는지 테스트해 주세요.",
    task: "지연 시간 [90,60,900,70] ms의 중앙값을 구해 줘",
  },
  fr: {
    name: "Médiane",
    meaning: "On trie les valeurs et on prend celle du milieu, ou la moyenne des deux centrales si l’effectif est pair.",
    prompt: "Quelques délais dépassés gonflent la moyenne. Ajoute la latence médiane au rapport en {target} et teste les lots de taille paire sans modifier l’ordre des mesures.",
    task: "Calcule la médiane des latences [90,60,900,70] en ms",
  },
  tags: "SQL Python NumPy R pandas statistics percentile p50",
  related: ['arithmetic-mean', 'variance', 'standard-deviation'],
  demo: () => {
    const sorted = [90, 60, 900, 70].sort((left, right) => left - right)
    const center = (sorted.length - 1) / 2
    return (sorted[Math.floor(center)] + sorted[Math.ceil(center)]) / 2
  },
  expected: 80,
} satisfies WordDefinition
