import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 42,
  name: ["Color Grading","色彩分级","カラーグレーディング","Etalonaje","색보정","Étalonnage"],
  meaning: [
    "Shape a consistent palette across highlights, midtones and shadows.",
    "分别控制高光、中间调与阴影的色彩，统一视觉基调。",
    "明暗ごとに色を整え、全体の調子を統一します。",
    "Unifica la paleta ajustando luces, medios y sombras.",
    "밝기별 색을 조절해 분위기를 통일합니다.",
    "Harmonise ombres, tons moyens et hautes lumières.",
  ],
  cue: [
    "Grade the platform shadows teal and the lamps amber. Preserve skin tone and the red scarf.",
    "站台暗部偏青，灯光保留琥珀色，肤色自然，围巾仍然是红色。",
    "影は青緑、照明は琥珀色。肌色と赤いマフラーを維持。",
    "Sombras verde azuladas y luces ámbar. Conserva piel y bufanda roja.",
    "그림자는 청록색, 등은 호박색. 피부와 빨간 목도리 색은 유지한다.",
    "Ombres bleu canard, lampes ambrées, peau naturelle et écharpe rouge.",
  ],
  tags: "色调 调色 teal orange 电影感 色彩",
  related: ["long-take","soft-light","end-frame"],
} satisfies VideoDefinition
