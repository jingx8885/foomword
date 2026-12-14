import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 5,
  en: {
    name: "Lerp",
    meaning: "Pick a point a given fraction of the way from one value to another.",
    prompt: "Our {target} moving platform overshoots. Interpolate between x=20 and x=100 at {input}% progress and clamp progress to the route endpoints.",
    task: "Move a platform {input}% of the way from x=20 to x=100 and return its position",
  },
  zh: {
    name: "线性插值",
    meaning: "按给定比例，在起点和终点之间取值。",
    prompt: "{target} 移动平台会冲过终点。在 x=20 和 x=100 间线性插值，进度 {input}% 时标出位置，超出范围就停在端点。",
    task: "让平台从 x=20 向 x=100 移动全程的 {input}%，返回位置",
  },
  ja: {
    name: "線形補間",
    meaning: "二つの値の間で、指定した割合だけ進んだ位置を求めます。",
    prompt: "{target} の足場を x=20〜100 で線形補間し、{input}% の位置を示して両端で制限してください。",
    task: "足場を x=20 から x=100 までの {input}% だけ進めて位置を返して",
  },
  es: {
    name: "Interpolación lineal",
    meaning: "Busca el punto a una fracción dada del recorrido entre dos valores.",
    prompt: "Interpola la plataforma en {target} entre 20 y 100 al {input}% y limita el recorrido a los extremos.",
    task: "Mueve una plataforma el {input}% del trayecto de x=20 a x=100 y devuelve su posición",
  },
  ko: {
    name: "선형 보간",
    meaning: "두 값 사이에서 지정한 비율만큼 이동한 지점을 구합니다.",
    prompt: "{target} 플랫폼을 20에서 100까지 선형 보간해 {input}% 위치를 표시하고 양끝을 제한해 주세요.",
    task: "발판을 x=20에서 x=100까지 거리의 {input}%만큼 옮기고 위치를 반환해 줘",
  },
  fr: {
    name: "Interpolation linéaire",
    meaning: "On trouve le point situé à une fraction donnée du trajet entre deux valeurs.",
    prompt: "En {target} interpole la plateforme de 20 à 100 à {input}% et borne le trajet aux extrémités.",
    task: "Déplace une plateforme de {input} % du trajet de x=20 à x=100 et renvoie sa position",
  },
  tags: "C# Unity GDScript GLSL JavaScript animation linear interpolation",
  related: ['easing', 'tween', 'keyframe', 'bezier-curve', 'polynomial-interpolation'],
  trial: {
    variable: "progress (%)",
    initial: 25,
    alternatives: {"50":60,"75":80},
  },
  effect: [
    "At {input}% of the path from 20 to 100, the platform is at x = {value}.",
    "从 20 移到 100，走完全程的 {input}% 时，平台位于 x = {value}。",
    "20 から 100 への経路の {input}% で x = {value}。",
    "Al {input}% del recorrido de 20 a 100, x = {value}.",
    "20에서 100까지 경로의 {input}% 지점은 x = {value}입니다.",
    "À {input}% du trajet de 20 à 100, la plateforme est à x = {value}.",
  ],
  demo: (percentage = 25) => {
    const start = 20
    const end = 100
    return start + (end - start) * (percentage / 100)
  },
  expected: 40,
} satisfies WordDefinition
