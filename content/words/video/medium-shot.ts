import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 18,
  name: ["Medium Shot","中景","ミディアムショット","Plano medio","미디엄 숏","Plan taille"],
  meaning: [
    "Frame roughly from the waist up to show face and gestures together.",
    "通常取腰部以上，同时读到表情与上身动作。",
    "腰から上で表情と身振りを両立します。",
    "Desde la cintura se ven el rostro y los gestos.",
    "허리 위로 표정과 몸짓을 함께 보여 줍니다.",
    "Cadre à la taille pour lire le visage et les gestes.",
  ],
  cue: [
    "Waist-up medium shot. Keep her shoulders and scarf in frame as she waits.",
    "腰部以上中景。她站着等待，双肩和垂在胸前的围巾都留在画内。",
    "腰上のショットで、待つ彼女の両肩とマフラーを収める。",
    "Plano de cintura. Mantén hombros y bufanda en cuadro mientras espera.",
    "허리 위를 잡고 기다리는 동안 어깨와 목도리를 화면에 둔다.",
    "Plan taille. Garde ses épaules et son écharpe dans le cadre pendant l’attente.",
  ],
  tags: "镜头语言 景别 腰部 半身 MS",
  related: ["close-up","full-shot","extreme-close-up"],
} satisfies VideoDefinition
