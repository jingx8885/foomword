import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 11,
  order: 45,
  en: {
    name: "Ambient Occlusion",
    meaning: "Darken creases by estimating how much nearby geometry blocks ambient light.",
    task: "Out of 8 equally weighted light samples, 3 are blocked. Multiply ambient brightness 80 by the visible fraction",
  },
  zh: {
    name: "环境光遮蔽",
    meaning: "估算周围几何体挡住的环境光，让缝隙和角落自然变暗。",
    task: "8 个等权光照样本中有 3 个被挡住，用可见比例乘以环境亮度 80",
  },
  ja: {
    name: "アンビエントオクルージョン",
    meaning: "周りの物体が環境光を遮る割合を見積もり、くぼみを暗くします。",
    task: "等しい重みの光サンプル 8 個のうち 3 個が遮られるとき、環境光 80 に可視割合を掛けて",
  },
  es: {
    name: "Oclusión ambiental",
    meaning: "Oscurece los rincones al estimar cuánta luz ambiental bloquean las superficies cercanas.",
    task: "De 8 muestras de luz de igual peso, 3 están bloqueadas. Multiplica el brillo ambiental 80 por la fracción visible",
  },
  ko: {
    name: "앰비언트 오클루전",
    meaning: "주변 물체가 환경광을 막는 비율을 추정해 틈을 어둡게 표현합니다.",
    task: "같은 가중치의 빛 샘플 8개 중 3개가 가려질 때 보이는 비율을 환경 밝기 80에 곱해 줘",
  },
  fr: {
    name: "Occlusion ambiante",
    meaning: "On assombrit les creux selon la lumière ambiante bloquée par les surfaces voisines.",
    task: "Sur 8 échantillons de lumière de même poids, 3 sont bloqués. Multiplie la luminosité ambiante 80 par la fraction visible",
  },
  tags: "AO SSAO Godot Unity Unreal GLSL shading lighting 3D",
  related: ['bloom', 'anti-aliasing', 'shader'],
  demo: () => {
    const visible = (8 - 3) / 8
    return 80 * visible
  },
  expected: 50,
} satisfies WordDefinition
