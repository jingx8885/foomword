import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 40,
  name: ["Rim Light","轮廓光","リムライト","Luz de contorno","림 라이트","Lumière de contour"],
  meaning: [
    "Light from behind traces an edge that separates the subject from the background.",
    "从后方描亮边缘，把人物从暗背景里分离出来。",
    "後方の光で輪郭を描き背景と分けます。",
    "La luz posterior dibuja el borde de la figura.",
    "뒤에서 비춰 가장자리를 배경과 분리합니다.",
    "Une lumière arrière détache la silhouette du fond.",
  ],
  cue: [
    "A warm lamp behind her outlines the hair and shoulders in gold. Keep her face readable in cool fill.",
    "身后暖灯沿发梢和肩膀勾出细金边，正脸保留冷色补光，五官仍清晰可见。",
    "後方の暖色光で髪と肩を金色に縁取り、顔は寒色の補助光で見せる。",
    "Luz cálida detrás, borde dorado en pelo y hombros. Relleno frío en la cara.",
    "뒤의 따뜻한 등이 머리와 어깨에 금빛 선을 만들고 얼굴은 차가운 보조광으로 밝힌다.",
    "Un liseré doré sur les cheveux et les épaules, un éclairage froid sur le visage.",
  ],
  tags: "灯光 布光 边缘光 逆光 轮廓光 backlight",
  related: ["soft-light","rack-focus","color-grading"],
} satisfies VideoDefinition
