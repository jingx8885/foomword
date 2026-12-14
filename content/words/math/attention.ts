import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 9,
  order: 49,
  en: {
    name: "Attention",
    meaning: "Compare a query with keys, then combine the associated values using the resulting weights.",
    prompt: "Check the {target} attention output by hand on a single query. Print dot products, normalized weights and the final weighted sum separately.",
    task: "Use single-dimensional dot-product attention with query 1, keys [0,1] and values [10,20]. Apply softmax and round the weighted result to two decimals",
  },
  zh: {
    name: "注意力机制",
    meaning: "将查询与各个键比较，再按得到的权重汇总对应的值。",
    prompt: "{target} 注意力模块先拿单个查询手算对齐。把点积、归一化权重和最终加权和分开输出。",
    task: "一维点积注意力的查询为 1，键为 [0,1]，值为 [10,20]。用 softmax 求权重后加权求和，结果保留两位小数",
  },
  ja: {
    name: "注意機構",
    meaning: "クエリとキーを比較し、得られた重みで対応する値を合成します。",
    prompt: "{target} で 1 クエリの内積、重み、加重和を別々に表示し検算してください。",
    task: "1 次元の内積注意機構でクエリ 1、キー [0,1]、値 [10,20] に softmax を使い、加重和を小数第 2 位まで丸めて",
  },
  es: {
    name: "Mecanismo de atención",
    meaning: "Compara una consulta con claves y combina los valores asociados con los pesos resultantes.",
    prompt: "En {target} muestra productos escalares, pesos y suma de una consulta para verificarla a mano.",
    task: "Usa atención por producto escalar en una dimensión con consulta 1, claves [0,1] y valores [10,20]. Aplica softmax y redondea la suma ponderada a dos decimales",
  },
  ko: {
    name: "어텐션",
    meaning: "쿼리를 키들과 비교하고 그 가중치로 대응하는 값들을 결합합니다.",
    prompt: "{target} 단일 쿼리의 내적, 가중치, 가중합을 따로 출력해 검산해 주세요.",
    task: "1차원 내적 어텐션에서 쿼리 1, 키 [0,1], 값 [10,20]에 softmax로 가중치를 구해 가중합을 소수점 둘째 자리까지 반올림해 줘",
  },
  fr: {
    name: "Mécanisme d’attention",
    meaning: "On compare une requête aux clés puis on combine les valeurs associées selon les poids obtenus.",
    prompt: "En {target} affiche produits scalaires, poids et somme pondérée pour vérifier une requête.",
    task: "En attention par produit scalaire à une dimension, prends la requête 1, les clés [0,1] et les valeurs [10,20]. Applique softmax et arrondis la somme pondérée à deux décimales",
  },
  tags: "Python PyTorch TensorFlow ML transformer LLM NLP query key value",
  related: ['embedding', 'rag', 'cosine-similarity'],
  demo: () => {
    const query = 1
    const values = [10, 20]
    const scores = [0, 1].map(key => Math.exp(query * key))
    const total = scores.reduce((sum, score) => sum + score, 0)
    const result = values.reduce((sum, value, index) => sum + value * scores[index] / total, 0)
    return Number(result.toFixed(2))
  },
  expected: 17.31,
} satisfies WordDefinition
