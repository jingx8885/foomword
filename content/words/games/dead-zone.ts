import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 16,
  en: {
    name: "Dead Zone",
    meaning: "Ignore small controller movements to prevent unintended drift.",
    prompt: "The {target} avatar drifts when the stick is released. Zero inputs below 0.1 magnitude and preserve intentional movement in both directions.",
    task: "Zero stick inputs with absolute value below 0.1 in [-0.03,0.08,0.6] and keep the rest",
  },
  zh: {
    name: "摇杆死区",
    meaning: "忽略摇杆中心附近的小幅偏移，防止角色自行漂移。",
    prompt: "{target} 手柄松开后角色还在漂。输入绝对值小于 0.1 归零，左右方向的有效输入都保留。",
    task: "处理摇杆输入 [-0.03,0.08,0.6]，绝对值小于 0.1 的置零，其余保留",
  },
  ja: {
    name: "デッドゾーン",
    meaning: "スティックの小さなずれを無視して意図しない移動を防ぎます。",
    prompt: "{target} でスティックの絶対値 0.1 未満を 0 にし両方向を試してください。",
    task: "入力 [−0.03,0.08,0.6] の絶対値が 0.1 未満のものだけ 0 にして",
  },
  es: {
    name: "Zona muerta",
    meaning: "Ignora pequeños movimientos del mando para evitar desplazamientos involuntarios.",
    prompt: "En {target} anula entradas de magnitud menor que 0.1 y conserva ambas direcciones.",
    task: "En [−0.03,0.08,0.6], pon a cero solo las entradas cuya magnitud sea menor que 0.1",
  },
  ko: {
    name: "데드 존",
    meaning: "스틱의 작은 움직임을 무시해 의도치 않은 이동을 막습니다.",
    prompt: "{target} 스틱 입력 절댓값 0.1 미만은 0으로 두고 양방향을 확인해 주세요.",
    task: "입력 [−0.03,0.08,0.6] 중 절댓값이 0.1보다 작은 값만 0으로 바꿔 줘",
  },
  fr: {
    name: "Zone morte",
    meaning: "On ignore les petits écarts du joystick pour éviter une dérive involontaire.",
    prompt: "En {target} annule les entrées de module inférieur à 0,1 et garde les deux directions.",
    task: "Dans [−0.03,0.08,0.6], remplace par zéro uniquement les entrées de valeur absolue inférieure à 0.1",
  },
  tags: "gamepad controller input Godot Unity C# JavaScript",
  related: ['cooldown', 'jump-buffer'],
  demo: () => [-0.03, 0.08, 0.6].map(axis => Math.abs(axis) < 0.1 ? 0 : axis),
  expected: [0, 0, 0.6],
} satisfies WordDefinition
