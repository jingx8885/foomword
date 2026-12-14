import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  en: {
    name: "Vector",
    meaning: "An ordered collection of components, often representing a direction or features.",
    prompt: "Build a {target} feature vector from clicks, saves and shares. Fix the component order and fill missing counts with zero before comparing users.",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  zh: {
    name: "向量",
    meaning: "按顺序排列的一组分量，可以表示方向或多项特征。",
    prompt: "用 {target} 把点击、收藏和转发组成用户特征向量。分量顺序固定，缺失计数补零后再比较用户。",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  ja: {
    name: "ベクトル",
    meaning: "方向や特徴を示す順序付きの成分です。",
    prompt: "{target} でクリック、保存、共有の順で特徴を作り、欠損を 0 にしてください。",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  es: {
    name: "Vector",
    meaning: "Lista ordenada de componentes o características.",
    prompt: "Forma en {target} un vector de clics, guardados y envíos en orden fijo, con ceros para ausencias.",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  ko: {
    name: "벡터",
    meaning: "방향이나 특징을 나타내는 순서 있는 성분 모음이에요.",
    prompt: "{target}로 클릭, 저장, 공유 순서의 벡터를 만들고 누락은 0으로 채워 주세요.",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  fr: {
    name: "Vecteur",
    meaning: "Suite ordonnée de composantes ou caractéristiques.",
    prompt: "Construis en {target} un vecteur clics, favoris, partages dans cet ordre avec zéros si absent.",
    task: "{clicks:4, saves:2, shares:1} → [clicks,saves,shares]",
  },
  tags: "features embedding 向量",
  related: ['matrix', 'dot-product', 'vector-normalization'],
  demo: () => {
    const features = { clicks:4, saves:2, shares:1 }
    return [features.clicks,features.saves,features.shares]
  },
  expected: [4,2,1],
} satisfies WordDefinition
