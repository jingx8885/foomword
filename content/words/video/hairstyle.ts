import type { VideoDefinition } from '../../types'

export default {
  phase: 1,
  order: 4,
  name: ["Hairstyle","发型","髪型","Peinado","헤어스타일","Coiffure"],
  meaning: [
    "Anchor the parting and length, then describe which strands can move.",
    "先固定分缝与长度，再指定哪些发丝可以动。",
    "分け目と長さを固定し、動く毛束を指定します。",
    "Fija raya y longitud, y elige qué mechones se mueven.",
    "가르마와 길이를 고정하고 움직일 머리카락을 지정합니다.",
    "Fixe la raie et la longueur, puis indique les mèches mobiles.",
  ],
  cue: [
    "Chin-length black bob with a side part. The bronze clip stays fixed as one fringe strand sways.",
    "侧分黑色短发刚好到下巴。黄铜发夹固定不动，只有额前的一缕碎发随风摆动。",
    "横分けの黒いあご丈ボブ。真鍮のピンは固定し、前髪一束だけ風に揺れる。",
    "Melena negra hasta la barbilla con raya lateral. El pasador queda fijo y oscila un mechón.",
    "옆 가르마의 턱선 검은 단발. 황동 핀은 그대로, 앞머리 한 가닥만 흔들린다.",
    "Carré noir au menton, raie sur le côté. La barrette reste fixe, une mèche oscille.",
  ],
  tags: "人物描写 发色 头发 hair movement",
  related: ["silhouette","wardrobe","character-reference"],
} satisfies VideoDefinition
