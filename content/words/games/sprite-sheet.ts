import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 4,
  en: {
    name: "Sprite Sheet",
    meaning: "One image holds multiple animation frames. Crop a different cell to change the pose.",
    task: "Find the top-left pixel of frame 6 in a 4-column sheet of 16×16 tiles, counting across from 0",
  },
  zh: {
    name: "精灵表",
    meaning: "把多帧动画排进同一张图，切换裁剪区域就能换动作。",
    task: "每行 4 帧，每帧 16×16 像素，从 0 按行编号，求编号 6 的左上角像素坐标",
  },
  ja: {
    name: "スプライトシート",
    meaning: "複数のコマを 1 枚の画像にまとめ、切り出す範囲を変えてポーズを切り替えます。",
    task: "1 行 4 列、各コマ 16×16 px の画像を左上から行ごとに 0 始まりで数え、番号 6 の左上座標を求めて",
  },
  es: {
    name: "Hoja de sprites",
    meaning: "Una imagen agrupa varios fotogramas. Cambia el recorte para cambiar de pose.",
    task: "En una hoja de 4 columnas con celdas de 16×16 px, numera por filas desde 0 y calcula la esquina superior izquierda del fotograma 6",
  },
  ko: {
    name: "스프라이트 시트",
    meaning: "여러 프레임을 한 이미지에 담고 잘라 낼 칸을 바꿔 자세를 바꿉니다.",
    task: "한 줄에 4칸이고 각 칸은 16×16 px인 시트에서 왼쪽 위부터 행 순서로 0번부터 세어 6번 칸의 왼쪽 위 좌표를 구해 줘",
  },
  fr: {
    name: "Planche de sprites",
    meaning: "Une seule image regroupe plusieurs poses. On change de pose en découpant une autre case.",
    task: "Sur une planche de 4 colonnes de cases de 16×16 px, numérote par lignes depuis 0 et trouve le coin supérieur gauche de la case 6",
  },
  tags: "JavaScript Canvas Phaser Godot Unity 2D animation",
  related: ['sprite-animation', 'texture-atlas', 'uv-mapping'],
  demo: () => {
    const frame = 6
    const columns = 4
    return [(frame % columns) * 16, Math.floor(frame / columns) * 16]
  },
  expected: [32, 16],
} satisfies WordDefinition
