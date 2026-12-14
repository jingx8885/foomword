import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 7,
  en: {
    name: "Vector Normalization",
    meaning: "Divide a nonzero vector by its length to keep its direction at unit length.",
    prompt: "Diagonal movement beats running straight. Fix the {target} input handler with vector normalization only above unit length, keeping gentle stick movement and neutral input intact.",
    task: "Normalize joystick direction [3,4] using its Euclidean length",
  },
  zh: {
    name: "向量归一化",
    meaning: "非零向量除以自身长度，就得到方向相同、长度为 1 的单位向量。",
    prompt: "斜着走比直走快。改一下 {target} 输入处理，只对长度超过 1 的方向向量做归一化，轻推摇杆还能慢走，松手后速度要归零。",
    task: "用欧氏长度归一化摇杆方向 [3,4]",
  },
  ja: {
    name: "ベクトルの正規化",
    meaning: "零でないベクトルを長さで割り、向きを保ちながら長さを 1 にします。",
    prompt: "斜め移動だけ速くなります。{target} の入力処理で長さが 1 を超えたときだけベクトルを正規化し、スティックの微入力と停止を維持してください。",
    task: "スティックの方向 [3,4] をユークリッドノルムで正規化して",
  },
  es: {
    name: "Normalización vectorial",
    meaning: "Divide un vector no nulo por su longitud para obtener otro con la misma dirección y longitud uno.",
    prompt: "Moverse en diagonal da ventaja. En el control de {target}, normaliza solo los vectores de longitud mayor que 1 y conserva tanto el movimiento lento como el reposo.",
    task: "Normaliza la dirección del mando [3,4] con la norma euclídea",
  },
  ko: {
    name: "벡터 정규화",
    meaning: "영벡터가 아닌 벡터를 길이로 나눠 방향을 유지하면서 길이를 1로 만듭니다.",
    prompt: "대각선으로 이동하면 더 빨라져요. {target} 입력 처리에서 길이가 1을 넘을 때만 벡터를 정규화해 주세요. 살짝 밀면 천천히 걷고 놓으면 멈춰야 해요.",
    task: "조이스틱 방향 [3,4]를 유클리드 노름으로 정규화해 줘",
  },
  fr: {
    name: "Normalisation vectorielle",
    meaning: "Diviser un vecteur non nul par sa norme conserve sa direction et ramène sa longueur à un.",
    prompt: "Le personnage accélère en diagonale. Dans le contrôleur en {target}, normalise uniquement les vecteurs de norme supérieure à 1 et préserve les petites inclinaisons du stick ainsi que le repos.",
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
