import type { VideoDefinition } from '../../types'

export default {
  phase: 4,
  order: 29,
  name: ["Zoom In","变焦推近","ズームイン","Zoom de acercamiento","줌 인","Zoom avant"],
  meaning: [
    "Increase focal length at a fixed camera position. Perspective stays the same.",
    "机位不动，增加焦距来放大画面，透视关系不变。",
    "位置は動かさず焦点距離を伸ばし、遠近感を保ちます。",
    "Alarga la focal sin mover la cámara ni alterar la perspectiva.",
    "위치 이동 없이 초점 거리를 늘려 원근을 유지합니다.",
    "Allonge la focale sans changer de point de vue.",
  ],
  cue: [
    "Keep the tripod planted. Zoom smoothly from her waist to her face; lamps and subject enlarge together.",
    "三脚架原地不动，从腰部中景平滑变焦到脸部特写。灯光和人物同比例放大。",
    "三脚を固定し腰上から顔へズーム。灯りも人物も同じ比率で拡大。",
    "Trípode fijo. Acerca de cintura a rostro; luces y sujeto crecen en la misma proporción.",
    "삼각대를 고정해 허리에서 얼굴로 줌인한다. 조명과 인물이 같은 비율로 커진다.",
    "Trépied fixe, zoome de la taille au visage. Lampes et sujet grandissent ensemble.",
  ],
  tags: "镜头语言 运镜 变焦 放大 光学变焦 镜头推进 zoom",
  related: ["pan","pull-back","tilt"],
} satisfies VideoDefinition
