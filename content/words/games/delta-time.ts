import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 4,
  order: 8,
  en: {
    name: "Delta Time",
    meaning: "Use elapsed time between frames to keep movement speed steady as frame rate changes.",
    prompt: "Motion speed in {target} changes with FPS. Convert frame milliseconds to seconds before applying velocity and verify the distance over one second.",
    task: "Return the total distance in pixels at 200 px/s across frames lasting [10,25,15] ms",
  },
  zh: {
    name: "帧间隔",
    meaning: "根据两帧间的实际时间计算位移，让不同帧率下的速度保持一致。",
    prompt: "{target} 运动速度跟着帧率变。把每帧毫秒数转成秒再乘速度，用不同帧间隔核对一秒的距离。",
    task: "速度为 200 像素/秒，三帧分别耗时 [10,25,15] 毫秒，求总位移像素数",
  },
  ja: {
    name: "デルタタイム",
    meaning: "フレーム間の経過時間を使ってフレームレートが変わっても移動速度を保ちます。",
    prompt: "{target} でフレーム時間を秒に直し、異なる FPS で 1 秒間の距離を確認してください。",
    task: "速度 200 px/s で各フレームが [10,25,15] ms のとき、合計何 px 移動するか求めて",
  },
  es: {
    name: "Tiempo entre fotogramas",
    meaning: "Ajusta el movimiento al tiempo entre fotogramas para conservar la velocidad cuando cambian los FPS.",
    prompt: "Convierte milisegundos a segundos en {target} y compara distancias al variar los FPS.",
    task: "Calcula la distancia total en píxeles a 200 px/s durante fotogramas de [10,25,15] ms",
  },
  ko: {
    name: "델타 타임",
    meaning: "프레임 사이의 경과 시간을 반영해 프레임률이 달라져도 속도를 유지합니다.",
    prompt: "{target}에서 프레임 시간을 초로 바꾸고 FPS별 1초 이동 거리를 비교해 주세요.",
    task: "속도 200 px/s로 [10,25,15] ms 동안 진행한 세 프레임의 총 이동 거리를 픽셀로 구해 줘",
  },
  fr: {
    name: "Temps entre deux images",
    meaning: "Le temps entre les images aide à maintenir la vitesse malgré les variations de cadence.",
    prompt: "En {target} convertis le temps en secondes et compare la distance sur une seconde à plusieurs cadences.",
    task: "Calcule la distance totale en pixels à 200 px/s sur des images durant [10,25,15] ms",
  },
  tags: "Unity C# Godot GDScript JavaScript FPS dt",
  related: ['game-loop', 'fixed-timestep'],
  demo: () => [10, 25, 15].reduce((distance, elapsed) => distance + 200 * elapsed / 1000, 0),
  expected: 10,
} satisfies WordDefinition
