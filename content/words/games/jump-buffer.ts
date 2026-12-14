import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 9,
  order: 14,
  en: {
    name: "Jump Buffer",
    meaning: "Remember a jump pressed just before landing so it can fire on contact.",
    prompt: "Players press jump just before landing and nothing happens. Buffer the {target} input for 80 ms and consume it once on landing.",
    task: "With an 80 ms buffer and landing at 500 ms, test independent jump presses at [390,450,500] ms",
  },
  zh: {
    name: "跳跃输入缓存",
    meaning: "短暂记住落地前按下的跳跃键，触地时自动起跳。",
    prompt: "玩家落地前按跳没反应。给 {target} 角色加 80 毫秒输入缓存，落地时有效就触发一次，消费后清掉。",
    task: "起跳缓存 80 毫秒，500 毫秒落地，分别判断在 [390,450,500] 毫秒按跳是否生效",
  },
  ja: {
    name: "ジャンプ先行入力",
    meaning: "着地直前のジャンプ入力を記憶して、地面に触れた瞬間にジャンプします。",
    prompt: "{target} で着地前 80 ms のジャンプ入力を保持し着地時に一度だけ使ってください。",
    task: "先行入力は 80 ms、着地は 500 ms として、[390,450,500] ms の各ジャンプ入力が有効か個別に判定して",
  },
  es: {
    name: "Búfer de salto",
    meaning: "Recuerda la pulsación de salto justo antes de aterrizar para saltar al tocar el suelo.",
    prompt: "En {target} conserva el salto 80 ms antes de aterrizar y consúmelo una sola vez.",
    task: "Con un búfer de 80 ms y aterrizaje a los 500 ms, prueba por separado los saltos pulsados en [390,450,500] ms",
  },
  ko: {
    name: "점프 입력 버퍼",
    meaning: "착지 직전의 점프 입력을 기억했다가 땅에 닿자마자 점프합니다.",
    prompt: "{target}에서 착지 전 80ms 점프 입력을 보관해 착지 시 한 번만 써 주세요.",
    task: "입력 버퍼가 80 ms이고 500 ms에 착지할 때 [390,450,500] ms의 점프 입력을 각각 판정해 줘",
  },
  fr: {
    name: "Mémoire de saut",
    meaning: "On conserve brièvement la commande de saut avant l’atterrissage pour sauter dès le contact.",
    prompt: "En {target} garde le saut 80 ms avant l’atterrissage et consomme-le une seule fois.",
    task: "Avec une mémoire de 80 ms et un atterrissage à 500 ms, teste séparément les appuis à [390,450,500] ms",
  },
  tags: "Godot platformer input C# GDScript Unity",
  related: ['coyote-time', 'variable-jump-height', 'dead-zone', 'cooldown'],
  demo: () => [390, 450, 500].map(pressed => pressed <= 500 && 500 - pressed <= 80),
  expected: [false, true, true],
} satisfies WordDefinition
