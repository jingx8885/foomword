import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 30,
  name: ["Pan","横摇","パン","Panorámica horizontal","팬","Panoramique horizontal"],
  meaning: [
    "Rotate left or right from a fixed position, rather than moving sideways.",
    "相机原地左右转动，不是整台相机横向移动。",
    "カメラの位置を変えず左右に振ります。",
    "Gira horizontalmente desde una posición fija.",
    "카메라 위치를 고정하고 좌우로 돌립니다.",
    "Pivote horizontalement sans déplacer le pied.",
  ],
  cue: [
    "Pan slowly right from the empty platform to the waiting woman. Stop when she reaches the middle of the frame.",
    "从空站台缓慢向右摇，带出等车的她。摇到她位于画面中央就停。",
    "空のホームから右にゆっくり振り、待つ女性が中央に来たら止める。",
    "Gira a la derecha desde el andén vacío y para al centrarla.",
    "빈 승강장에서 오른쪽으로 천천히 돌려 여성이 중앙에 오면 멈춘다.",
    "Depuis le quai vide, pivote à droite jusqu’à la centrer.",
  ],
  tags: "镜头语言 运镜 摇镜头 横摇 水平摇摄 平摇 panning",
  related: ["tilt","zoom-in","tracking-shot"],
} satisfies VideoDefinition
