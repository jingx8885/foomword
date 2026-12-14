import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 20,
  name: ["Extreme Close-Up","局部大特写","極端なクローズアップ","Primerísimo primer plano","익스트림 클로즈업","Très gros plan"],
  meaning: [
    "Isolate one small detail instead of showing the whole face.",
    "只拍一个局部，而非整张脸。",
    "顔全体でなく細部を切り取ります。",
    "Aísla un detalle en vez del rostro entero.",
    "얼굴 전체 대신 작은 부분을 강조합니다.",
    "Isole un détail plutôt que le visage entier.",
  ],
  cue: [
    "Crop tightly around her eyes and brows. A tiny amber reflection sits in each pupil; the mouth is out of frame.",
    "只取双眼和眉毛，瞳孔里各有一点琥珀色灯光，嘴巴完全在画外。",
    "両目と眉だけを写し、瞳に琥珀色の光。口は画面外。",
    "Solo ojos y cejas. Un punto ámbar en cada pupila; boca fuera de campo.",
    "눈과 눈썹만 담고 눈동자마다 호박빛 반사점이 보인다. 입은 화면 밖이다.",
    "Seulement les yeux et les sourcils. Reflet ambré dans chaque pupille, bouche hors champ.",
  ],
  tags: "镜头语言 景别 大特写 眼部 ECU insert",
  related: ["rule-of-thirds","close-up","low-angle"],
} satisfies VideoDefinition
