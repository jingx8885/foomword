import type { VideoDefinition } from '../../types'

export default {
  phase: 3,
  order: 16,
  name: ["Wide Shot","远景","ロングショット","Plano general","와이드 숏","Plan large"],
  meaning: [
    "The surroundings dominate; the person is small but located clearly.",
    "环境占画面大部分，人物很小，但能看出她身处何处。",
    "背景が主役で、人物の位置が分かる引きです。",
    "El entorno domina y sitúa a la persona.",
    "배경을 넓게 담아 인물의 위치를 보여 줍니다.",
    "Le décor domine et situe le personnage.",
  ],
  cue: [
    "Wide shot down the platform. She takes up one third of the frame height beneath long rows of lamps.",
    "远景沿站台展开，成排灯光延伸到远处，她在灯下只占画面高度的三分之一。",
    "長いホームの照明の下、人物の高さは画面の三分の一。",
    "Plano general del andén. Bajo las lámparas, ella ocupa un tercio de la altura.",
    "승강장 조명 아래 인물은 화면 높이의 3분의 1만 차지한다.",
    "Plan large du quai. Sous les lampes, elle occupe un tiers de la hauteur.",
  ],
  tags: "镜头语言 景别 远景 广角 环境 WS long shot",
  related: ["full-shot","eye-level","medium-shot"],
} satisfies VideoDefinition
