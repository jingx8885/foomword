import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 3,
  name: ["Wardrobe","服装造型","衣装","Vestuario","의상","Costume"],
  meaning: [
    "Specify cut, material and color so clothing reacts plausibly to movement.",
    "交代衣物的剪裁、材质、颜色，顺带说明动起来的质感。",
    "服の形・素材・色と動き方を指定します。",
    "Define corte, tejido y color para orientar cómo se mueve la ropa.",
    "옷의 재단과 소재, 색을 정하고 움직임을 지정합니다.",
    "Précise coupe, matière et couleur ainsi que le mouvement du tissu.",
  ],
  cue: [
    "A boxy navy raincoat over a heavy red wool scarf. A gust lifts only the loose scarf end.",
    "她穿宽肩藏蓝雨衣，围厚实的红羊毛围巾。风过时只有垂下的围巾末端扬起。",
    "紺のゆったりしたレインコートに赤い厚手の毛糸のマフラー。風で先だけ浮く。",
    "Impermeable azul marino holgado y bufanda gruesa de lana roja. Solo se levanta la punta con el viento.",
    "각진 남색 우비와 두꺼운 빨간 울 목도리. 바람에 목도리 끝만 살짝 든다.",
    "Imperméable ample bleu marine, épaisse écharpe rouge en laine. Seule son extrémité se soulève au vent.",
  ],
  tags: "人物描写 服饰 服装 穿搭 outfit costume fabric",
  related: ["hairstyle","facial-features","silhouette"],
} satisfies VideoDefinition
