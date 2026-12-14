import type { VideoDefinition } from '../../types'

export default {
  phase: 2,
  order: 12,
  name: ["Facial Expression","面部表情","表情","Expresión facial","표정","Expression du visage"],
  meaning: [
    "Describe coordinated changes in brows, eyes and mouth.",
    "把情绪拆成眉、眼和嘴的联动。",
    "眉、目、口の連動で感情を示します。",
    "Coordina cejas, ojos y boca para mostrar emoción.",
    "눈썹과 눈, 입의 변화를 함께 묘사합니다.",
    "Coordonne les sourcils, les yeux et la bouche.",
  ],
  cue: [
    "Her brows relax, her lower eyelids lift and her lips slowly form a closed-mouth smile. Hold it.",
    "眉头舒展，下眼睑轻抬，嘴角缓缓上扬成一个不露齿的微笑，保持住。",
    "眉を緩め、下まぶたを上げ、口を閉じたまま静かに微笑む。",
    "Relaja las cejas, eleva los párpados inferiores y sostiene una sonrisa de labios cerrados.",
    "눈썹이 풀리고 아래 눈꺼풀이 올라가며 입을 다문 미소를 유지한다.",
    "Ses sourcils se détendent, ses paupières inférieures remontent. Elle garde un sourire discret, bouche fermée.",
  ],
  tags: "人物描写 表情 情绪 smile 微笑",
  related: ["gesture","blocking","action-beat"],
} satisfies VideoDefinition
