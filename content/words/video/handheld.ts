import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 35,
  name: ["Handheld","手持镜头","手持ち撮影","Cámara en mano","핸드헬드","Caméra à l’épaule"],
  meaning: [
    "Small irregular drift suggests a camera held by a person.",
    "轻微、不规则的漂移带出手持拍摄的临场感。",
    "小さな不規則な揺れが臨場感を生みます。",
    "Una deriva irregular leve transmite presencia humana.",
    "작은 불규칙한 흔들림이 현장감을 줍니다.",
    "Une dérive irrégulière évoque la présence du cadreur.",
  ],
  cue: [
    "Hold a steady medium shot by hand. Add slight breathing drift, no large jolts or sudden reframing.",
    "手持中景，画面随呼吸有轻微起伏，避免大幅震动或突然重新构图。",
    "手持ちの腰上。呼吸ほどの揺れに抑え、急な動きは避ける。",
    "Plano medio a mano con vaivén respiratorio, sin sacudidas fuertes.",
    "허리 위를 손으로 촬영하며 호흡만큼 흔들고 급격한 움직임은 피한다.",
    "Plan taille à main levée, léger souffle, sans secousses brusques.",
  ],
  tags: "镜头语言 运镜 手持摄影 呼吸感 handheld camera",
  related: ["truck-right","locked-off","dolly-zoom"],
} satisfies VideoDefinition
