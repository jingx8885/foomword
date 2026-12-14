import type { VideoDefinition } from '../../types'

export default {
  phase: 5,
  order: 45,
  name: ["Aspect Ratio","画幅比例","画面比率","Relación de aspecto","화면비","Format d’image"],
  meaning: [
    "Width divided by height determines how much space is available around a subject.",
    "宽高比决定主体周围可用的空间。生成工具有画幅设置时也要同步指定。",
    "幅と高さの比で余白が変わります。",
    "La proporción de ancho y alto cambia el espacio alrededor.",
    "가로세로 비율이 주변 공간을 결정합니다.",
    "Le rapport largeur-hauteur détermine l’espace disponible.",
  ],
  cue: [
    "Vertical 9:16 portrait. Center her face and scarf, leaving room above her head. Select 9:16 in the generator settings too.",
    "9:16 竖屏，脸和围巾居中，头顶留白。生成设置也选择 9:16。",
    "縦 9:16。顔とマフラーを中央に置き、頭上に余白。設定も 9:16 にする。",
    "Vertical 9:16. Centra rostro y bufanda con aire sobre la cabeza. Selecciona 9:16 también en los ajustes.",
    "세로 9:16. 얼굴과 목도리는 중앙, 머리 위는 여백. 설정도 9:16으로 맞춘다.",
    "Vertical 9:16. Centre le visage et l’écharpe, laisse de l’air en haut. Règle aussi le format sur 9:16.",
  ],
  tags: "视频比例 画幅 竖屏 横屏 9:16 16:9",
  related: ["first-frame","end-frame","match-cut"],
} satisfies VideoDefinition
