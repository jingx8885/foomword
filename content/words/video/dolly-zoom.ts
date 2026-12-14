import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 37,
  name: ["Dolly Zoom","反向变焦","ドリーズーム","Dolly zoom","돌리 줌","Travelling compensé"],
  meaning: [
    "Combine a dolly and an opposing zoom to change perspective without resizing the subject.",
    "移动机位同时反向变焦，让主体大小不变，背景透视显著改变。",
    "前後移動と逆のズームで人物の大きさを保ち遠近感を変えます。",
    "Compensa el avance con zoom inverso para cambiar la perspectiva.",
    "전진과 반대 줌을 합쳐 인물 크기는 유지하고 원근을 바꿉니다.",
    "Compense le déplacement par un zoom opposé pour modifier la perspective.",
  ],
  cue: [
    "Dolly toward her while zooming out. Keep her face the same size as the station lights appear to recede.",
    "摄影机向她推进，同时变焦拉广。脸在画面里大小不变，站台灯光仿佛向后退去。",
    "前進しながらズームアウト。顔は同じ大きさで背景の灯りが遠のく。",
    "Avanza abriendo el zoom. Mantén el tamaño del rostro mientras se alejan las luces.",
    "앞으로 이동하며 줌아웃한다. 얼굴 크기는 그대로, 배경 조명은 멀어진다.",
    "Avance en dézoomant. Garde le visage de même taille, les lumières reculent.",
  ],
  tags: "镜头语言 运镜 希区柯克变焦 滑动变焦 眩晕效果 vertigo",
  related: ["push-in","truck-right","pull-back"],
} satisfies VideoDefinition
