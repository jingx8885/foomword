import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 22,
  name: ["Low Angle","低机位仰拍","ローアングル","Contrapicado","로우 앵글","Contre-plongée"],
  meaning: [
    "Look up from below the subject. A low horizon can make her imposing.",
    "从人物下方向上拍，低地平线能强化人物气势。",
    "下から見上げ、低い地平線で存在感を強めます。",
    "Mira desde abajo para dar presencia.",
    "아래에서 올려다봐 존재감을 키웁니다.",
    "Regarde depuis le bas pour accentuer la présence.",
  ],
  cue: [
    "Set the camera below her waist, looking up. Drop the horizon and silhouette her shoulders against the sky.",
    "机位低于腰部，向上仰拍。地平线压到画面底部，肩线衬着天空。",
    "腰より低い位置から仰ぎ、地平線を下げ、肩を空に重ねる。",
    "Desde debajo de la cintura apunta arriba. Horizonte bajo y hombros contra el cielo.",
    "허리 아래에서 위를 향해 낮은 수평선과 하늘에 걸친 어깨를 담는다.",
    "Sous la taille, vise vers le haut. Horizon bas, épaules sur le ciel.",
  ],
  tags: "镜头语言 机位 仰拍 低角度 虫视",
  related: ["high-angle","rule-of-thirds","over-the-shoulder"],
} satisfies VideoDefinition
