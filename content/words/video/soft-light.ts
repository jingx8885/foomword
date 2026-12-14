import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 41,
  name: ["Soft Light","柔光","柔らかい光","Luz suave","부드러운 빛","Lumière douce"],
  meaning: [
    "A broad light source creates gradual shadow edges.",
    "大面积光源会让明暗交界变得柔和。",
    "広い光源で影の境界を滑らかにします。",
    "Una fuente amplia suaviza el borde de la sombra.",
    "넓은 광원은 그림자 경계를 부드럽게 합니다.",
    "Une grande source adoucit les bords des ombres.",
  ],
  cue: [
    "A large diffused panel to camera left wraps light around her cheeks. Let the shadow fade gradually.",
    "镜头左侧的大柔光板照亮脸颊，脸上的阴影边缘缓缓过渡，不要硬切。",
    "カメラ左の大きな拡散光で頬を包み、影をなだらかにする。",
    "Panel difuso grande a la izquierda, transición suave sobre las mejillas.",
    "왼쪽 큰 확산광으로 볼을 감싸고 그림자를 부드럽게 연결한다.",
    "Grande source diffuse à gauche, ombre progressive sur les joues.",
  ],
  tags: "灯光 布光 柔光 漫射 diffuse",
  related: ["color-grading","rim-light","long-take"],
} satisfies VideoDefinition
