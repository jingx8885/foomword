import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 4,
  en: {
    name: "Sprite Sheet",
    meaning: "One image holds multiple animation frames. Crop a different cell to change the pose.",
    prompt: "The {target} walk cycle shows a neighboring frame after wrapping rows. Derive crop coordinates from the zero-based frame index and sheet width.",
    task: "Find the top-left pixel of frame 6 in a 4-column sheet of 16×16 tiles, counting across from 0",
  },
  zh: {
    name: "精灵表",
    meaning: "把多帧动画排进同一张图，切换裁剪区域就能换动作。",
    prompt: "{target} 行走动画换行后切到了旁边一帧。用从 0 开始的编号和每行帧数重算裁切坐标。",
    task: "每行 4 帧，每帧 16×16 像素，从 0 按行编号，求编号 6 的左上角像素坐标",
  },
  ja: {
    name: "スプライトシート",
    meaning: "複数のコマを 1 枚の画像にまとめ、切り出す範囲を変えてポーズを切り替えます。",
    prompt: "{target} の歩行画像で 0 始まりの番号から改行後の切り出し位置を直してください。",
    task: "1 行 4 列、各コマ 16×16 px の画像を左上から行ごとに 0 始まりで数え、番号 6 の左上座標を求めて",
  },
  es: {
    name: "Hoja de sprites",
    meaning: "Una imagen agrupa varios fotogramas. Cambia el recorte para cambiar de pose.",
    prompt: "Corrige en {target} el recorte al cambiar de fila usando índice desde cero y ancho de hoja.",
    task: "En una hoja de 4 columnas con celdas de 16×16 px, numera por filas desde 0 y calcula la esquina superior izquierda del fotograma 6",
  },
  ko: {
    name: "스프라이트 시트",
    meaning: "여러 프레임을 한 이미지에 담고 잘라 낼 칸을 바꿔 자세를 바꿉니다.",
    prompt: "{target} 걷기 시트에서 0부터 시작하는 번호로 줄 전환 후 잘라낼 좌표를 고쳐 주세요.",
    task: "한 줄에 4칸이고 각 칸은 16×16 px인 시트에서 왼쪽 위부터 행 순서로 0번부터 세어 6번 칸의 왼쪽 위 좌표를 구해 줘",
  },
  fr: {
    name: "Planche de sprites",
    meaning: "Une seule image regroupe plusieurs poses. On change de pose en découpant une autre case.",
    prompt: "Corrige la découpe en {target} au changement de ligne avec des indices à partir de zéro.",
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
