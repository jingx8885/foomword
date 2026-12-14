import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 9,
  name: ["Body Language","肢体语言","ボディーランゲージ","Lenguaje corporal","몸짓","Langage corporel"],
  meaning: [
    "Shoulders, spine and weight convey emotion without speech.",
    "用肩颈、脊背和重心传递情绪，不靠台词。",
    "肩や背中、重心で気持ちを示します。",
    "La postura expresa emoción sin hablar.",
    "어깨와 척추, 무게중심으로 감정을 전합니다.",
    "Épaules, dos et appuis expriment une émotion sans paroles.",
  ],
  cue: [
    "Her shoulders start high and tense. As she exhales they lower, and she straightens slightly.",
    "她起初缩着脖子、双肩耸起。随着一口气呼出，肩膀落下，背慢慢挺直。",
    "緊張で上げていた両肩を息とともに下ろし、少し背を伸ばす。",
    "Empieza con los hombros tensos y altos. Al exhalar los baja y endereza la espalda.",
    "긴장해 올렸던 어깨를 숨을 내쉬며 내리고 등을 살짝 편다.",
    "D’abord crispée, elle expire, abaisse les épaules puis se redresse légèrement.",
  ],
  tags: "人物描写 肢体语言 姿态 姿势 posture",
  related: ["head-turn","microexpression","blocking"],
} satisfies VideoDefinition
