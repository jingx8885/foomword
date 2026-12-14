import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 4,
  en: {
    name: "Cosine Similarity",
    meaning: "Compare the directions of two nonzero vectors without letting their lengths affect the score.",
    prompt: "Long articles dominate our related-posts list. Try cosine similarity in the {target} reranker, handle zero vectors explicitly and check that scaling a document vector leaves its rank unchanged.",
    task: "Calculate the cosine similarity of query vector [1,0] and document vector [3,4]",
  },
  zh: {
    name: "余弦相似度",
    meaning: "比较两个非零向量的方向是否一致，得分不受向量长度影响。",
    prompt: "相关推荐里总是长文章排在前面。把 {target} 重排逻辑换成余弦相似度，单独处理零向量，再测一下文档向量等比例放大后排名会不会变。",
    task: "计算查询向量 [1,0] 和文档向量 [3,4] 的余弦相似度",
  },
  ja: {
    name: "コサイン類似度",
    meaning: "長さに左右されず、二つの非零ベクトルの向きがどの程度近いかを測ります。",
    prompt: "関連記事で長文ばかり上位に出ます。{target} の再ランキングにコサイン類似度を使い、ゼロベクトルを処理して、文書ベクトルを正の定数倍しても順位が変わらないか確認してください。",
    task: "検索ベクトル [1,0] と文書ベクトル [3,4] のコサイン類似度を計算して",
  },
  es: {
    name: "Similitud del coseno",
    meaning: "Compara las direcciones de dos vectores no nulos sin que influya su longitud.",
    prompt: "Los artículos largos copan las recomendaciones. Usa similitud del coseno en el reordenador de {target}, trata los vectores nulos y verifica que duplicar un vector conserve su posición.",
    task: "Calcula la similitud del coseno entre la consulta [1,0] y el documento [3,4]",
  },
  ko: {
    name: "코사인 유사도",
    meaning: "두 벡터 모두 길이가 0이 아닐 때 길이와 관계없이 방향이 얼마나 비슷한지 측정합니다.",
    prompt: "긴 글만 추천 상단에 떠요. {target} 재정렬 로직을 코사인 유사도로 바꾸고 영벡터를 처리한 뒤 벡터를 두 배로 키워도 순위가 유지되는지 확인해 주세요.",
    task: "검색어 벡터 [1,0]과 문서 벡터 [3,4]의 코사인 유사도를 구해 줘",
  },
  fr: {
    name: "Similarité cosinus",
    meaning: "On compare les directions de deux vecteurs non nuls indépendamment de leur longueur.",
    prompt: "Les articles longs occupent toutes les premières places. Passe le reclassement en {target} à la similarité cosinus, traite les vecteurs nuls et vérifie que doubler un vecteur conserve son rang.",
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
