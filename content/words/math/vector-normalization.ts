import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 7,
  en: {
    name: "Vector Normalization",
    meaning: "Divide a nonzero vector by its length to keep its direction at unit length.",
    task: "Normalize joystick direction [3,4] using its Euclidean length",
  },
  zh: {
    name: "向量归一化",
    meaning: "非零向量除以自身长度，就得到方向相同、长度为 1 的单位向量。",
    task: "用欧氏长度归一化摇杆方向 [3,4]",
  },
  ja: {
    name: "ベクトルの正規化",
    meaning: "零でないベクトルを長さで割り、向きを保ちながら長さを 1 にします。",
    task: "スティックの方向 [3,4] をユークリッドノルムで正規化して",
  },
  es: {
    name: "Normalización vectorial",
    meaning: "Divide un vector no nulo por su longitud para obtener otro con la misma dirección y longitud uno.",
    task: "Normaliza la dirección del mando [3,4] con la norma euclídea",
  },
  ko: {
    name: "벡터 정규화",
    meaning: "영벡터가 아닌 벡터를 길이로 나눠 방향을 유지하면서 길이를 1로 만듭니다.",
    task: "조이스틱 방향 [3,4]를 유클리드 노름으로 정규화해 줘",
  },
  fr: {
    name: "Normalisation vectorielle",
    meaning: "Diviser un vecteur non nul par sa norme conserve sa direction et ramène sa longueur à un.",
    task: "Normalise la direction du joystick [3,4] avec la norme euclidienne",
  },
  tags: "GLSL Unity C# Python NumPy norm L2 geometry",
  related: ['dot-product', 'vector-projection', 'cosine-similarity'],
  demo: () => {
    const direction = [3, 4]
    const length = Math.hypot(...direction)
    return direction.map(component => component / length)
  },
  expected: [0.6, 0.8],
} satisfies WordDefinition
