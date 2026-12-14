import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "Cosine Similarity",
    meaning: "Compare the directions of two nonzero vectors without letting their lengths affect the score.",
    task: "Calculate the cosine similarity of query vector [1,0] and document vector [3,4]",
  },
  zh: {
    name: "余弦相似度",
    meaning: "比较两个非零向量的方向是否一致，得分不受向量长度影响。",
    task: "计算查询向量 [1,0] 和文档向量 [3,4] 的余弦相似度",
  },
  ja: {
    name: "コサイン類似度",
    meaning: "長さに左右されず、二つの非零ベクトルの向きがどの程度近いかを測ります。",
    task: "検索ベクトル [1,0] と文書ベクトル [3,4] のコサイン類似度を計算して",
  },
  es: {
    name: "Similitud del coseno",
    meaning: "Compara las direcciones de dos vectores no nulos sin que influya su longitud.",
    task: "Calcula la similitud del coseno entre la consulta [1,0] y el documento [3,4]",
  },
  ko: {
    name: "코사인 유사도",
    meaning: "두 벡터 모두 길이가 0이 아닐 때 길이와 관계없이 방향이 얼마나 비슷한지 측정합니다.",
    task: "검색어 벡터 [1,0]과 문서 벡터 [3,4]의 코사인 유사도를 구해 줘",
  },
  fr: {
    name: "Similarité cosinus",
    meaning: "On compare les directions de deux vecteurs non nuls indépendamment de leur longueur.",
    task: "Calcule la similarité cosinus entre le vecteur de requête [1,0] et celui du document [3,4]",
  },
  tags: "Python NumPy embeddings vector search RAG NLP",
  related: ['dot-product', 'vector-projection', 'vector-normalization', 'attention', 'embedding', 'rag'],
  demo: () => {
    const query = [1, 0]
    const document = [3, 4]
    const dot = query.reduce((sum, value, index) => sum + value * document[index], 0)
    return dot / (Math.hypot(...query) * Math.hypot(...document))
  },
  expected: 0.6,
} satisfies WordDefinition
