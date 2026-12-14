import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 10,
  name: ["Head Turn","转头","顔を向ける","Giro de cabeza","고개 돌리기","Rotation de tête"],
  meaning: [
    "Give the head a direction and an end pose independent of the torso.",
    "分别指定头和躯干的朝向，写明转到哪里停。",
    "胴体と頭の向き、止まる角度を分けます。",
    "Define dirección y ángulo final de la cabeza sin girar el torso.",
    "몸과 별도로 머리 방향과 끝 각도를 정합니다.",
    "Définis le mouvement de tête indépendamment du buste.",
  ],
  cue: [
    "Her eyes lead to screen right. Her head follows to a three-quarter view; her shoulders stay square.",
    "眼睛先看向画面右侧，头随后转到四分之三侧脸，肩膀仍正对镜头。",
    "目が先に画面右を向き、顔が斜めまで追う。肩は正面のまま。",
    "Los ojos van a la derecha; la cabeza sigue hasta tres cuartos. Hombros de frente.",
    "눈이 먼저 오른쪽을 보고 고개가 사선까지 따라간다. 어깨는 정면이다.",
    "Les yeux vont à droite, la tête suit jusqu’au trois-quarts. Épaules de face.",
  ],
  tags: "人物描写 侧脸 回眸 转头 profile",
  related: ["blocking","body-language","facial-expression"],
} satisfies VideoDefinition
