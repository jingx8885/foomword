import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 16,
  en: {
    name: "Dead Zone",
    meaning: "Ignore small controller movements to prevent unintended drift.",
    task: "Zero stick inputs with absolute value below 0.1 in [-0.03,0.08,0.6] and keep the rest",
  },
  zh: {
    name: "摇杆死区",
    meaning: "忽略摇杆中心附近的小幅偏移，防止角色自行漂移。",
    task: "处理摇杆输入 [-0.03,0.08,0.6]，绝对值小于 0.1 的置零，其余保留",
  },
  ja: {
    name: "デッドゾーン",
    meaning: "スティックの小さなずれを無視して意図しない移動を防ぎます。",
    task: "入力 [−0.03,0.08,0.6] の絶対値が 0.1 未満のものだけ 0 にして",
  },
  es: {
    name: "Zona muerta",
    meaning: "Ignora pequeños movimientos del mando para evitar desplazamientos involuntarios.",
    task: "En [−0.03,0.08,0.6], pon a cero solo las entradas cuya magnitud sea menor que 0.1",
  },
  ko: {
    name: "데드 존",
    meaning: "스틱의 작은 움직임을 무시해 의도치 않은 이동을 막습니다.",
    task: "입력 [−0.03,0.08,0.6] 중 절댓값이 0.1보다 작은 값만 0으로 바꿔 줘",
  },
  fr: {
    name: "Zone morte",
    meaning: "On ignore les petits écarts du joystick pour éviter une dérive involontaire.",
    task: "Dans [−0.03,0.08,0.6], remplace par zéro uniquement les entrées de valeur absolue inférieure à 0.1",
  },
  tags: "gamepad controller input Godot Unity C# JavaScript",
  related: ['cooldown', 'jump-buffer'],
  demo: () => [-0.03, 0.08, 0.6].map(axis => Math.abs(axis) < 0.1 ? 0 : axis),
  expected: [0, 0, 0.6],
} satisfies WordDefinition
