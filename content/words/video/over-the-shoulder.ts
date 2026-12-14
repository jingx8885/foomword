import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 24,
  name: ["Over-the-Shoulder Shot","过肩镜头","肩越しショット","Plano sobre el hombro","오버숄더 숏","Plan en amorce"],
  meaning: [
    "Frame one character past the shoulder of another to connect them in space.",
    "越过前景人物的肩膀拍对面的人，建立两人位置关系。",
    "手前の肩越しに相手を写し位置関係を示します。",
    "Encuadra a alguien por encima del hombro de otra persona.",
    "앞사람 어깨 너머로 상대를 담아 관계를 보입니다.",
    "Cadre une personne par-dessus l’épaule d’une autre.",
  ],
  cue: [
    "A blurred shoulder occupies the left foreground. Beyond it she looks toward the visitor, her face sharp.",
    "左前景留来人的虚焦肩膀，越过肩膀看她。她望向来人，脸部清晰。",
    "左手前にぼけた肩。その向こうで彼女が相手を見る。顔は鮮明。",
    "Hombro desenfocado a la izquierda. Al fondo ella mira al visitante, rostro nítido.",
    "왼쪽 앞에 흐린 어깨. 너머의 인물은 방문객을 바라보고 얼굴은 선명하다.",
    "Épaule floue à gauche au premier plan. Au-delà, elle regarde le visiteur, visage net.",
  ],
  tags: "镜头语言 构图 过肩 OTS 对话",
  related: ["dutch-angle","high-angle","eye-level"],
} satisfies VideoDefinition
