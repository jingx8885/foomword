import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 13,
  name: ["Gesture","手势","手振り","Gesto","손짓","Geste"],
  meaning: [
    "A small, purposeful hand movement can replace a line of dialogue.",
    "一次有明确意图的手部动作可以代替一句话。",
    "手の動きで言葉に代えます。",
    "Una acción de la mano sustituye una frase.",
    "짧은 손동작으로 대사를 대신합니다.",
    "Un mouvement de main remplace une réplique.",
  ],
  cue: [
    "She lifts one hand to shoulder height, palm out, then holds it still in greeting.",
    "她把一只手举到肩膀高度，掌心向外，停住，向远处的人打招呼。",
    "片手を肩まで上げ、手のひらを外に向けたまま挨拶する。",
    "Levanta una mano hasta el hombro, palma hacia fuera, y la deja quieta para saludar.",
    "한 손을 어깨까지 들어 손바닥을 밖으로 보이며 인사한다.",
    "Elle lève une main à hauteur d’épaule, paume vers l’extérieur, et la garde levée pour saluer.",
  ],
  tags: "人物描写 手势 手部动作 hand movement",
  related: ["action-beat","facial-expression","blink"],
} satisfies VideoDefinition
