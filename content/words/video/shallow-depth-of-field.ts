import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 38,
  name: ["Shallow Depth of Field","浅景深","浅い被写界深度","Poca profundidad de campo","얕은 심도","Faible profondeur de champ"],
  meaning: [
    "Only a narrow range of distances looks sharp.",
    "只有狭窄的一段距离清晰，前后景都可以虚化。",
    "狭い距離範囲だけにピントが合います。",
    "Solo queda nítida una franja de distancia.",
    "좁은 거리 범위만 선명합니다.",
    "Seule une mince zone de profondeur est nette.",
  ],
  cue: [
    "Keep her eyes sharp. Let platform lights behind her dissolve into soft amber circles.",
    "焦点锁在她的眼睛上，身后的站台灯化成一团团柔和的琥珀色光斑。",
    "目を鮮明にし、後ろの照明は琥珀色の丸いぼけにする。",
    "Ojos nítidos, luces del andén convertidas en círculos ámbar suaves.",
    "눈은 선명하게, 뒤 조명은 부드러운 호박빛 원으로 흐린다.",
    "Garde les yeux nets et transforme les lampes du fond en disques ambrés.",
  ],
  tags: "镜头语言 景深 背景虚化 DOF bokeh 光斑",
  related: ["rack-focus","match-cut","rim-light"],
} satisfies VideoDefinition
