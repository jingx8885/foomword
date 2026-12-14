import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 23,
  name: ["High Angle","高机位俯拍","ハイアングル","Picado","하이 앵글","Plongée"],
  meaning: [
    "Look down from above the subject and reveal more of the ground.",
    "从人物上方向下看，能交代更多地面信息。",
    "上から見下ろし地面を広く見せます。",
    "Mira desde arriba para mostrar más suelo.",
    "위에서 내려다보며 바닥을 많이 보여 줍니다.",
    "Regarde depuis le haut pour révéler le sol.",
  ],
  cue: [
    "Look down from above her head. The wet platform fills the lower frame and the horizon rises.",
    "机位高于头顶，向下俯拍。湿站台铺满下半幅，地平线升高。",
    "頭上から俯瞰し、下半分に濡れたホーム、地平線は高く。",
    "Desde sobre su cabeza apunta abajo. Andén mojado en la mitad inferior, horizonte alto.",
    "머리 위에서 내려다본다. 아래는 젖은 승강장, 수평선은 높게.",
    "Depuis le dessus de sa tête, vise le quai mouillé. Horizon haut.",
  ],
  tags: "镜头语言 机位 俯拍 高角度",
  related: ["over-the-shoulder","low-angle","dutch-angle"],
} satisfies VideoDefinition
