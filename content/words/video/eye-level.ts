import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 26,
  name: ["Eye Level","平视镜头","目線の高さ","Altura de los ojos","아이 레벨","Hauteur des yeux"],
  meaning: [
    "Place the camera at the subject’s eye height for a neutral view.",
    "镜头与人物眼睛等高，形成平等对视的感觉。",
    "人物の目と同じ高さで自然に写します。",
    "La cámara está a la altura de sus ojos.",
    "눈높이에 카메라를 놓아 자연스럽게 담습니다.",
    "Place la caméra au niveau du regard.",
  ],
  cue: [
    "Keep the camera level with her eyes. The horizon passes behind them and pillars stay upright.",
    "相机放在她的眼睛高度，地平线经过眼后，立柱保持竖直。",
    "目の高さに水平線を合わせ、柱は垂直に保つ。",
    "Horizonte a la altura de los ojos y columnas verticales.",
    "눈높이에 수평선을 맞추고 기둥은 수직이다.",
    "Horizon à hauteur des yeux, piliers verticaux.",
  ],
  tags: "镜头语言 平视 机位",
  related: ["wide-shot","dutch-angle","full-shot"],
} satisfies VideoDefinition
