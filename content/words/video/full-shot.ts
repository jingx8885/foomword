import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 17,
  name: ["Full Shot","全景","フルショット","Plano entero","풀 숏","Plan en pied"],
  meaning: [
    "Keep the whole figure visible from head to feet.",
    "从头顶到脚底完整入画，重点看身体动作。",
    "頭から足先まで全身を収めます。",
    "Muestra el cuerpo de la cabeza a los pies.",
    "머리부터 발끝까지 전신을 담습니다.",
    "Montre le corps de la tête aux pieds.",
  ],
  cue: [
    "Frame her from hair to boots, leaving a small gap above and below. Keep both feet visible.",
    "全身入画，从头发到靴子上下各留一点空隙，两脚始终可见。",
    "髪からブーツまで上下に少し余白を残し、両足を見せる。",
    "Deja un margen sobre el pelo y bajo las botas. Ambos pies visibles.",
    "머리와 부츠 위아래에 여백을 남기고 두 발을 보인다.",
    "Laisse une marge au-dessus des cheveux et sous les bottes. Pieds visibles.",
  ],
  tags: "镜头语言 景别 全身 全身镜头 FS",
  related: ["medium-shot","wide-shot","close-up"],
} satisfies VideoDefinition
