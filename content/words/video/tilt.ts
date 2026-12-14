import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 31,
  name: ["Tilt","纵摇","ティルト","Panorámica vertical","틸트","Panoramique vertical"],
  meaning: [
    "Angle the camera up or down without lifting the camera body.",
    "机位高度固定，镜头朝上或朝下转动。",
    "高さを変えず上下に向けます。",
    "Inclina arriba o abajo sin elevar la cámara.",
    "높이 이동 없이 위아래로 회전합니다.",
    "Pivote verticalement sans lever la caméra.",
  ],
  cue: [
    "Start on her boots. Tilt upward along the coat and stop at her face. Do not raise the tripod.",
    "从靴子起幅，沿雨衣缓慢上摇，停在她的脸上。三脚架不升高。",
    "ブーツからコートに沿い顔まで上に振る。三脚は上げない。",
    "Desde las botas inclina hacia arriba por el abrigo hasta la cara. Trípode fijo.",
    "부츠에서 우비를 따라 얼굴까지 올려다본다. 삼각대는 그대로다.",
    "Pars des bottes et remonte le long du manteau jusqu’au visage. Pied fixe.",
  ],
  tags: "镜头语言 运镜 上摇 下摇 纵摇 垂直摇摄 tilt up",
  related: ["tracking-shot","pan","orbit-shot"],
} satisfies VideoDefinition
