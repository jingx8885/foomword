import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 49,
  en: {
    name: "Sprite Animation",
    meaning: "Cycle through a sequence of 2D images at a chosen speed to show movement.",
    task: "Loop sprite frames 0 to 3 for 100 ms each starting at time 0. Return frame indices at [0,150,390,420] ms",
  },
  zh: {
    name: "精灵动画",
    meaning: "以指定速度循环播放一系列二维图像，表现运动。",
    task: "从时刻 0 开始，循环播放编号 0 至 3 的精灵帧，每帧 100 毫秒，返回 [0,150,390,420] 毫秒对应的帧编号",
  },
  ja: {
    name: "スプライトアニメーション",
    meaning: "2D 画像の列を一定の速さで繰り返し、動きを表現します。",
    task: "時刻 0 からフレーム 0〜3 を各 100 ms でループし、[0,150,390,420] ms の番号を返して",
  },
  es: {
    name: "Animación de sprites",
    meaning: "Repite una secuencia de imágenes 2D a una velocidad dada para crear movimiento.",
    task: "Desde el tiempo 0 repite los fotogramas 0 a 3 de 100 ms cada uno y devuelve sus índices en [0,150,390,420] ms",
  },
  ko: {
    name: "스프라이트 애니메이션",
    meaning: "2D 이미지들을 일정한 속도로 반복 재생해 움직임을 표현합니다.",
    task: "시각 0부터 프레임 0~3을 각 100 ms씩 반복하고 [0,150,390,420] ms의 프레임 번호를 반환해 줘",
  },
  fr: {
    name: "Animation de sprites",
    meaning: "Une séquence d’images 2D répétée à une vitesse donnée crée un mouvement.",
    task: "Dès l’instant 0, répète les images 0 à 3 durant chacune 100 ms et renvoie les indices à [0,150,390,420] ms",
  },
  tags: "Godot AnimatedSprite2D Unity Phaser JavaScript 2D frame rate",
  related: ['sprite-sheet', 'texture-atlas', 'uv-mapping'],
  demo: () => [0, 150, 390, 420].map(time => Math.floor(time / 100) % 4),
  expected: [0, 1, 3, 0],
} satisfies WordDefinition
