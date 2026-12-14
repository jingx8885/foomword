import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 7,
  name: ["Eyeline","视线","視線","Línea de mirada","시선","Direction du regard"],
  meaning: [
    "Where the eyes point tells us what holds attention off screen.",
    "眼睛看向何处，暗示画外有什么在吸引她。",
    "目の向きで画面外の対象を示します。",
    "Los ojos señalan lo que atrae su atención fuera de campo.",
    "눈이 향하는 방향으로 화면 밖 관심 대상을 암시합니다.",
    "Les yeux suggèrent ce qui attire son attention hors champ.",
  ],
  cue: [
    "Keep her chin still. Her eyes flick from center to screen right and settle there.",
    "下巴不动，眼珠从正前方快速移向画面右侧，定在那里。",
    "あごを動かさず視線だけ正面から画面右に移し、止める。",
    "Sin mover el mentón, pasa la mirada del centro a la derecha del cuadro y mantenla.",
    "턱은 그대로 두고 눈만 정면에서 화면 오른쪽으로 빠르게 옮겨 멈춘다.",
    "Menton immobile, ses yeux filent du centre vers la droite du cadre et s’y arrêtent.",
  ],
  tags: "人物描写 眼神 视线方向 gaze 目光",
  related: ["microexpression","blink","body-language"],
} satisfies VideoDefinition
