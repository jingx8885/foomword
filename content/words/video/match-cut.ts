import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 47,
  name: ["Match Cut","匹配剪辑","マッチカット","Corte por semejanza","매치 컷","Raccord graphique"],
  meaning: [
    "Cut between shots that share a shape, position or movement.",
    "用相似的形状、位置或动作连接两个镜头。",
    "形や位置、動きの共通点で二つのショットをつなぎます。",
    "Enlaza dos planos por forma, posición o movimiento.",
    "같은 모양, 위치, 동작으로 두 컷을 잇습니다.",
    "Relie deux plans par une forme, une position ou un mouvement.",
  ],
  cue: [
    "Cut from the round station lamp to the round catchlight in her eye. Match both circles at frame center.",
    "从站台圆灯切到她瞳孔里的圆形反光。两个圆心都落在画面中央。",
    "駅の丸い照明から瞳の丸い反射に切り替え、中心を合わせる。",
    "Corta de la lámpara circular al reflejo redondo del ojo. Centra ambos círculos.",
    "둥근 역 조명에서 눈동자의 둥근 반사로 자른다. 두 원을 화면 중앙에 둔다.",
    "Coupe de la lampe ronde au reflet dans son œil. Centre les deux cercles.",
  ],
  tags: "剪辑 匹配剪辑 转场 动作匹配 raccord",
  related: ["shallow-depth-of-field","first-frame","rack-focus"],
} satisfies VideoDefinition
