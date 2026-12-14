import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 25,
  name: ["Dutch Angle","荷兰角","ダッチアングル","Plano holandés","더치 앵글","Plan débullé"],
  meaning: [
    "Roll the camera so the horizon tilts and the scene feels unsettled.",
    "绕镜头光轴旋转，让地平线倾斜，制造不安感。",
    "光軸まわりに回し地平線を傾けます。",
    "Gira la cámara sobre su eje para inclinar el horizonte.",
    "광축을 중심으로 돌려 수평선을 기울입니다.",
    "Incline l’horizon par rotation sur l’axe optique.",
  ],
  cue: [
    "Roll the frame clockwise by twelve degrees. Keep the station pillars parallel to one another, not to the screen edges.",
    "画面顺时针倾斜 12 度。站台立柱彼此平行，但不再平行于画框边缘。",
    "画面を時計回りに 12 度傾け、柱は互いに平行のまま。",
    "Gira 12 grados a la derecha. Los pilares siguen paralelos entre sí.",
    "시계 방향 12도 기울이고 기둥끼리는 평행하게 유지한다.",
    "Incline de 12 degrés dans le sens horaire. Les piliers restent parallèles entre eux.",
  ],
  tags: "镜头语言 构图 荷兰角 倾斜 镜头倾斜 canted angle",
  related: ["eye-level","over-the-shoulder","wide-shot"],
} satisfies VideoDefinition
