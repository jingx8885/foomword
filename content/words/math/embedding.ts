import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 50,
  en: {
    name: "Embedding",
    meaning: "Represent a token or item as a numeric vector that can capture useful relationships.",
    task: "Look up token IDs [2,0,2] in the zero-indexed embedding table [[1,0],[0,1],[0.5,0.5]] and return their vectors in order",
  },
  zh: {
    name: "向量嵌入",
    meaning: "把词元或其他对象表示为数值向量，便于模型表达对象间的关系。",
    task: "嵌入表 [[1,0],[0,1],[0.5,0.5]] 从 0 开始编号，按顺序查出词元 ID [2,0,2] 对应的向量",
  },
  ja: {
    name: "埋め込み",
    meaning: "トークンや項目を数値ベクトルで表し、項目間の関係を捉えます。",
    task: "0 始まりの埋め込み表 [[1,0],[0,1],[0.5,0.5]] でトークン ID [2,0,2] に対応するベクトルを順に返して",
  },
  es: {
    name: "Representación vectorial",
    meaning: "Representa un token o elemento con un vector numérico que puede reflejar relaciones útiles.",
    task: "Busca los ID [2,0,2] en la tabla de vectores [[1,0],[0,1],[0.5,0.5]] indexada desde 0 y devuelve sus vectores en orden",
  },
  ko: {
    name: "임베딩",
    meaning: "토큰이나 항목을 수치 벡터로 나타내 유용한 관계를 표현할 수 있습니다.",
    task: "0부터 시작하는 임베딩 표 [[1,0],[0,1],[0.5,0.5]]에서 토큰 ID [2,0,2]에 해당하는 벡터를 순서대로 반환해 줘",
  },
  fr: {
    name: "Plongement vectoriel",
    meaning: "Un vecteur numérique représente un élément ou un jeton et peut refléter des relations utiles.",
    task: "Dans la table de plongements [[1,0],[0,1],[0.5,0.5]] indexée depuis 0, cherche les identifiants [2,0,2] et renvoie leurs vecteurs dans cet ordre",
  },
  tags: "Python PyTorch TensorFlow NLP LLM vector RAG token lookup",
  related: ['attention', 'rag', 'cosine-similarity'],
  demo: () => {
    const table = [[1, 0], [0, 1], [0.5, 0.5]]
    return [2, 0, 2].map(token => table[token])
  },
  expected: [[0.5, 0.5], [1, 0], [0.5, 0.5]],
} satisfies WordDefinition
