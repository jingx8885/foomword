import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 11,
  en: {
    name: "Vector Projection",
    meaning: "Keep only the component of a vector that lies along a chosen direction.",
    task: "Project velocity [5,1] orthogonally onto the line spanned by [1,1] and return the projected vector",
  },
  zh: {
    name: "向量投影",
    meaning: "只保留向量在指定方向上的分量。",
    task: "把速度 [5,1] 正交投影到 [1,1] 张成的直线上，返回投影向量",
  },
  ja: {
    name: "ベクトルの射影",
    meaning: "ベクトルのうち指定した方向に沿う成分だけを取り出します。",
    task: "速度 [5,1] を [1,1] が張る直線に正射影し、結果のベクトルを返して",
  },
  es: {
    name: "Proyección vectorial",
    meaning: "Conserva solo la componente de un vector que sigue una dirección dada.",
    task: "Proyecta ortogonalmente la velocidad [5,1] sobre la recta generada por [1,1] y devuelve el vector",
  },
  ko: {
    name: "벡터 정사영",
    meaning: "벡터에서 지정한 방향과 나란한 성분만 남깁니다.",
    task: "속도 [5,1]을 [1,1]이 생성하는 직선에 정사영하고 결과 벡터를 반환해 줘",
  },
  fr: {
    name: "Projection vectorielle",
    meaning: "On conserve uniquement la composante d’un vecteur suivant une direction donnée.",
    task: "Projette orthogonalement la vitesse [5,1] sur la droite engendrée par [1,1] et renvoie le vecteur obtenu",
  },
  tags: "Python NumPy GLSL physics geometry orthogonal projection",
  related: ['dot-product', 'cosine-similarity', 'vector-normalization'],
  demo: () => {
    const velocity = [5, 1]
    const axis = [1, 1]
    const dot = velocity.reduce((sum, value, index) => sum + value * axis[index], 0)
    const squared = axis.reduce((sum, value) => sum + value ** 2, 0)
    return axis.map(value => value * dot / squared)
  },
  expected: [3, 3],
} satisfies WordDefinition
