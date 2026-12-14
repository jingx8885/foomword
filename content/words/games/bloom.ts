import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 10,
  order: 46,
  en: {
    name: "Bloom",
    meaning: "Blur bright regions and add them back to the scene to create a soft glow.",
    prompt: "Glow washes out the entire {target} scene. Blur only brightness above the threshold and verify dark pixels far from highlights stay unchanged.",
    task: "For brightness [0,4,0], blur only the excess above 2 with weights [0.25,0.5,0.25] and zero padding, then add it to the original",
  },
  zh: {
    name: "泛光",
    meaning: "将高亮区域模糊后叠加回原画面，在亮部周围形成柔和光晕。",
    prompt: "{target} 场景开辉光后满屏发白。只提取超过阈值的亮度做模糊，远离高亮的暗部要保持原样。",
    task: "对亮度 [0,4,0] 中超过 2 的部分用 [0.25,0.5,0.25] 加权模糊，边缘补零，再加回原亮度",
  },
  ja: {
    name: "ブルーム",
    meaning: "明るい部分をぼかして元の画面に足し、柔らかい光を作ります。",
    prompt: "{target} で閾値を超えた光だけぼかし遠くの暗部を保ってください。",
    task: "輝度 [0,4,0] の 2 を超えた分だけ重み [0.25,0.5,0.25] でぼかし、端を 0 で補い元の値に加えて",
  },
  es: {
    name: "Resplandor",
    meaning: "Difumina las zonas brillantes y súmalas a la escena para crear un halo suave.",
    prompt: "En {target} difumina solo el exceso de brillo y conserva los tonos oscuros lejanos.",
    task: "Para [0,4,0] difumina el exceso sobre 2 con pesos [0.25,0.5,0.25] y relleno de ceros. Súmalo al original",
  },
  ko: {
    name: "블룸",
    meaning: "밝은 부분을 흐리게 해 원래 장면에 더하고 부드러운 빛 번짐을 만듭니다.",
    prompt: "{target}에서 임계값 초과 밝기만 흐리고 먼 암부를 유지해 주세요.",
    task: "밝기 [0,4,0] 중 2를 넘는 부분만 가중치 [0.25,0.5,0.25]와 제로 패딩으로 흐리게 하고 원본에 더해 줘",
  },
  fr: {
    name: "Halo lumineux",
    meaning: "On floute les régions claires puis on les ajoute à la scène pour créer un halo doux.",
    prompt: "En {target} floute seulement l’excès de lumière et protège les zones sombres éloignées.",
    task: "Pour [0,4,0], floute l’excès au-dessus de 2 avec les poids [0.25,0.5,0.25] et des zéros aux bords, puis ajoute-le à l’original",
  },
  tags: "GLSL HDR VFX Unity Godot Unreal post-processing glow blur",
  related: ['ambient-occlusion', 'anti-aliasing', 'shader'],
  demo: () => {
    const original = [0, 4, 0]
    const glow = original.map(value => Math.max(0, value - 2))
    return original.map((value, index) =>
      value + 0.25 * (glow[index - 1] ?? 0) + 0.5 * glow[index] + 0.25 * (glow[index + 1] ?? 0))
  },
  expected: [0.5, 5, 0.5],
} satisfies WordDefinition
