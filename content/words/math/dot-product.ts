import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 2,
  en: {
    name: "Dot Product",
    meaning: "Multiply matching vector components and add the results to get a single number.",
    task: "Score a search result by taking the dot product of weights [3,2,1] and features [4,0,2]",
  },
  zh: {
    name: "点积",
    meaning: "把两个向量的对应分量相乘后相加，得到一个标量。",
    task: "对权重 [3,2,1] 与特征 [4,0,2] 求点积，作为搜索结果的分数",
  },
  ja: {
    name: "内積",
    meaning: "ベクトルの対応する成分を掛け、その総和を一つの数として求めます。",
    task: "重み [3,2,1] と特徴量 [4,0,2] の内積を検索結果のスコアとして返して",
  },
  es: {
    name: "Producto escalar",
    meaning: "Multiplica las componentes correspondientes de dos vectores y suma los productos.",
    task: "Puntúa un resultado de búsqueda con el producto escalar de los pesos [3,2,1] y los atributos [4,0,2]",
  },
  ko: {
    name: "내적",
    meaning: "두 벡터에서 같은 위치의 성분끼리 곱한 뒤 모두 더해 한 수를 얻습니다.",
    task: "가중치 [3,2,1]과 특성 [4,0,2]의 내적으로 검색 결과 점수를 구해 줘",
  },
  fr: {
    name: "Produit scalaire",
    meaning: "On multiplie les composantes correspondantes de deux vecteurs, puis on additionne les produits.",
    task: "Calcule le score de recherche par produit scalaire des poids [3,2,1] et des caractéristiques [4,0,2]",
  },
  tags: "Python NumPy C++ GLSL vector inner product ranking",
  related: ['vector-projection', 'cosine-similarity', 'vector-normalization', 'cross-product', 'trigonometry'],
  demo: () => {
    const features = [4, 0, 2]
    return [3, 2, 1].reduce((score, weight, index) => score + weight * features[index], 0)
  },
  expected: 14,
} satisfies WordDefinition
