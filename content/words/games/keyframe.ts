import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 26,
  en: {
    name: "Keyframe",
    meaning: "Set a property at specific times and interpolate between those anchors.",
    prompt: "The {target} lift changes speed at the wrong time. Interpolate between neighboring keyframes using their actual timestamps and test the exact peak.",
    task: "Given [seconds,height] keys [[0,0],[1,8],[3,0]], linearly sample height at 2 seconds",
  },
  zh: {
    name: "关键帧",
    meaning: "在特定时刻指定属性值，在相邻的关键帧之间插值。",
    prompt: "{target} 升降台变速时机不对。按相邻关键帧的真实时间间隔插值，核对最高点的时刻和高度。",
    task: "已知 [秒,高度] 关键帧 [[0,0],[1,8],[3,0]]，线性插值求第 2 秒的高度",
  },
  ja: {
    name: "キーフレーム",
    meaning: "決まった時刻に属性値を設定し、それらの間を補間します。",
    prompt: "{target} の昇降台を実際のキー時刻で補間し最高点を確認してください。",
    task: "[秒,高さ] のキー [[0,0],[1,8],[3,0]] から 2 秒時点の高さを線形補間して",
  },
  es: {
    name: "Fotograma clave",
    meaning: "Fija valores en instantes concretos e interpola entre ellos.",
    prompt: "Interpola en {target} según los tiempos reales de las claves y prueba el punto más alto.",
    task: "Con claves [segundos,altura] [[0,0],[1,8],[3,0]], interpola linealmente la altura a los 2 segundos",
  },
  ko: {
    name: "키프레임",
    meaning: "특정 시점에 속성값을 지정하고 그 사이를 보간합니다.",
    prompt: "{target} 승강대를 실제 키프레임 시간으로 보간하고 정점을 확인해 주세요.",
    task: "[초,높이] 키 [[0,0],[1,8],[3,0]]에서 2초일 때 높이를 선형 보간해 줘",
  },
  fr: {
    name: "Image clé",
    meaning: "On fixe une propriété à des instants précis et on interpole entre ces repères.",
    prompt: "En {target} interpole selon les instants clés réels et vérifie le sommet.",
    task: "Avec les clés [secondes,hauteur] [[0,0],[1,8],[3,0]], interpole linéairement la hauteur à 2 secondes",
  },
  tags: "Godot Unity CSS JavaScript Blender animation timeline",
  related: ['lerp', 'easing', 'tween', 'bezier-curve'],
  demo: () => {
    const keys = [{ time: 0, height: 0 }, { time: 1, height: 8 }, { time: 3, height: 0 }]
    const previous = keys.filter(key => key.time <= 2).pop()
    const next = keys.find(key => key.time > 2)
    if (!previous || !next) return null
    const fraction = (2 - previous.time) / (next.time - previous.time)
    return previous.height + (next.height - previous.height) * fraction
  },
  expected: 4,
} satisfies WordDefinition
