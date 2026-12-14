import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 3,
  order: 10,
  en: {
    name: "Tilemap",
    meaning: "Build a level on a grid where each cell points to a reusable tile.",
    prompt: "The {target} map editor paints the wrong cell near borders. Convert pixels to zero-based tile coordinates using floor and test both sides of a tile boundary.",
    task: "Convert pixel (70,35) into a zero-based [column,row] on a grid of 32 px square tiles",
  },
  zh: {
    name: "瓦片地图",
    meaning: "把关卡划成网格，每格引用一块可复用的图块。",
    prompt: "{target} 地图编辑器在格子边缘容易画错。像素坐标除以瓦片边长后向下取整，测一下分界线左右各一个像素。",
    task: "方形瓦片边长 32 像素，把像素 (70,35) 转成从 0 开始的 [列,行]",
  },
  ja: {
    name: "タイルマップ",
    meaning: "各マスが再利用可能なタイルを参照する格子でステージを組み立てます。",
    prompt: "{target} で画素を切り捨ててタイル番号にし境界の両側を試してください。",
    task: "一辺 32 px の正方形タイル上でピクセル (70,35) を 0 始まりの [列,行] に変換して",
  },
  es: {
    name: "Mapa de teselas",
    meaning: "Construye niveles con una cuadrícula donde cada celda apunta a una pieza reutilizable.",
    prompt: "Convierte píxeles a celdas en {target} redondeando hacia abajo y prueba ambos lados del borde.",
    task: "Convierte el píxel (70,35) en [columna,fila] desde 0 para teselas cuadradas de 32 px",
  },
  ko: {
    name: "타일맵",
    meaning: "격자의 각 칸이 재사용 가능한 타일을 가리키도록 레벨을 만듭니다.",
    prompt: "{target} 픽셀을 내림으로 타일 좌표로 바꾸고 경계 양쪽을 시험해 주세요.",
    task: "한 변이 32 px인 정사각형 타일에서 픽셀 (70,35)를 0부터 시작하는 [열,행]으로 변환해 줘",
  },
  fr: {
    name: "Carte de tuiles",
    meaning: "Une grille dont chaque case référence une tuile réutilisable forme un niveau.",
    prompt: "En {target} arrondis les coordonnées de case vers le bas et teste les deux côtés de la limite.",
    task: "Convertis le pixel (70,35) en [colonne,ligne] à partir de 0 sur des tuiles carrées de 32 px",
  },
  tags: "Godot Unity Tiled JavaScript Phaser grid 2D",
  related: ['procedural-generation', 'pathfinding', 'navmesh'],
  demo: () => [70, 35].map(pixel => Math.floor(pixel / 32)),
  expected: [2, 1],
} satisfies WordDefinition
