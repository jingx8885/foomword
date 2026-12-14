import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 8,
  order: 47,
  en: {
    name: "Anti-Aliasing",
    meaning: "Smooth jagged edges by estimating how much of each pixel a shape covers.",
    prompt: "Diagonal edges look jagged in {target}. Resolve four coverage samples per pixel and compare edge brightness against a single sample.",
    task: "Average four equally weighted subsamples of an edge pixel with brightness [0,200,200,200]",
  },
  zh: {
    name: "抗锯齿",
    meaning: "估算图形覆盖像素的比例，减轻物体边缘的锯齿感。",
    prompt: "{target} 斜线边缘锯齿明显。每个像素取四个子样本合成，和单点采样对比边缘亮度。",
    task: "边缘像素有四个等权子样本，亮度为 [0,200,200,200]，求合成后的平均亮度",
  },
  ja: {
    name: "アンチエイリアシング",
    meaning: "図形がピクセルを覆う割合を推定して輪郭のギザギザを抑えます。",
    prompt: "{target} で画素ごとに 4 点を合成し単一点とエッジを比べてください。",
    task: "輪郭の画素で輝度 [0,200,200,200] の 4 個のサブサンプルを等しい重みで平均して",
  },
  es: {
    name: "Suavizado de bordes",
    meaning: "Suaviza los dientes de sierra estimando qué parte de cada píxel cubre la figura.",
    prompt: "En {target} combina cuatro submuestras y compara el borde con una sola muestra.",
    task: "Promedia las cuatro submuestras de igual peso de un píxel del borde con brillos [0,200,200,200]",
  },
  ko: {
    name: "안티앨리어싱",
    meaning: "도형이 픽셀을 덮는 비율을 추정해 테두리의 계단 현상을 줄입니다.",
    prompt: "{target} 픽셀당 네 샘플을 합쳐 단일 샘플과 경계 밝기를 비교해 주세요.",
    task: "경계 픽셀의 밝기 [0,200,200,200]인 하위 샘플 네 개를 같은 가중치로 평균 내 줘",
  },
  fr: {
    name: "Anticrénelage",
    meaning: "On lisse les bords en estimant la part de chaque pixel couverte par la forme.",
    prompt: "En {target} combine quatre sous-échantillons par pixel et compare le bord à un seul.",
    task: "Moyenne les quatre sous-échantillons de même poids d’un pixel de bord de luminosités [0,200,200,200]",
  },
  tags: "MSAA SSAA FXAA TAA sampling WebGL Godot Unity GPU rendering",
  related: ['ambient-occlusion', 'bloom', 'shader'],
  demo: () => {
    const samples = [0, 200, 200, 200]
    return samples.reduce((sum, value) => sum + value, 0) / samples.length
  },
  expected: 150,
} satisfies WordDefinition
