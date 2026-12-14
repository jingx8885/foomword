import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 19,
  name: ["Close-Up","特写","クローズアップ","Primer plano","클로즈업","Gros plan"],
  meaning: [
    "Fill the frame with the face so small reactions read clearly.",
    "让脸占据画面，观众能看见细小反应。",
    "顔を大きく写し、小さな反応を見せます。",
    "El rostro llena el cuadro para leer reacciones sutiles.",
    "얼굴을 크게 담아 작은 반응을 읽습니다.",
    "Le visage remplit le cadre pour révéler les réactions fines.",
  ],
  cue: [
    "Close-up from forehead to just below the chin. Hold her eyes in focus as a small smile forms.",
    "面部特写，从前额取到下巴下方。焦点留在眼睛上，嘴角慢慢浮出笑意。",
    "額からあご下まで。目にピントを合わせたまま微笑む。",
    "Desde la frente hasta bajo la barbilla. Mantén los ojos enfocados mientras sonríe.",
    "이마에서 턱 아래까지. 미소를 지을 때 눈에 초점을 유지한다.",
    "Du front au menton, garde les yeux nets quand le sourire apparaît.",
  ],
  tags: "镜头语言 景别 脸部大特写 面部近景 CU portrait",
  related: ["extreme-close-up","medium-shot","rule-of-thirds"],
} satisfies VideoDefinition
