import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 2,
  name: ["Facial Features","面部特征","顔立ち","Rasgos faciales","얼굴 특징","Traits du visage"],
  meaning: [
    "Describe stable shapes and marks rather than a vague beauty label.",
    "用稳定的形状和标记代替「长得好看」。",
    "美しさよりも顔の形や目印を具体的に書きます。",
    "Describe formas y marcas estables en vez de decir «bonita».",
    "막연한 미모 대신 얼굴형과 표시를 구체화합니다.",
    "Précise les formes et les marques plutôt qu’un jugement de beauté.",
  ],
  cue: [
    "Frame her oval face, straight dark brows and three freckles under each eye. Keep those marks as she blinks.",
    "近看她的椭圆脸、平直黑眉，两眼下方各有三颗雀斑。眨眼时雀斑位置保持不变。",
    "卵形の顔、まっすぐな黒眉、両目の下に各三つのそばかす。瞬きでも位置を保つ。",
    "Rostro ovalado, cejas oscuras rectas y tres pecas bajo cada ojo, sin cambiar al parpadear.",
    "달걀형 얼굴, 곧은 검은 눈썹, 양쪽 눈 밑에 주근깨 세 개씩. 눈을 깜박여도 위치는 그대로다.",
    "Visage ovale, sourcils noirs droits, trois taches de rousseur sous chaque œil, fixes quand elle cligne des yeux.",
  ],
  tags: "人物描写 长相 五官 脸型 portrait face",
  related: ["wardrobe","character-consistency","hairstyle"],
} satisfies VideoDefinition
