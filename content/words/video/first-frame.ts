import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 46,
  name: ["First Frame","首帧","開始フレーム","Fotograma inicial","첫 프레임","Image initiale"],
  meaning: [
    "An opening image can anchor composition and identity in image-to-video tools.",
    "图生视频时用起始图约束开场构图和人物外观。",
    "画像から動画を作るとき開始画像で構図を定めます。",
    "Una imagen inicial fija la composición de partida.",
    "이미지 기반 영상에서 시작 구도와 모습을 정합니다.",
    "Une image de départ fixe le cadrage initial.",
  ],
  cue: [
    "Start from the supplied still: face centered, eyes forward. Hold the initial framing, then let her eyes turn right.",
    "以随附静帧起始，人物居中，目视前方。先稳住开场画面，再让视线移向右边。",
    "添付の静止画から開始。中央で正面を見た後、視線だけ右へ。",
    "Parte de la imagen adjunta con rostro centrado y mirada frontal. Luego mira a la derecha.",
    "첨부 정지 화면으로 시작해 얼굴 중앙, 정면 응시 후 오른쪽을 본다.",
    "Pars de l’image fournie, visage centré de face, puis glisse le regard à droite.",
  ],
  tags: "首帧 首尾帧 图生视频 image to video 初始帧",
  related: ["match-cut","aspect-ratio","shallow-depth-of-field"],
} satisfies VideoDefinition
