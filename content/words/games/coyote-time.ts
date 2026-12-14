import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 10,
  order: 15,
  en: {
    name: "Coyote Time",
    meaning: "Give the player a short window to jump after walking off a ledge.",
    prompt: "Edges feel unforgiving in our {target} platformer. Allow one jump up to {input} ms after walking off a ledge, including the exact boundary, but never grant a second jump.",
    task: "Allow jumping for up to {input} ms after leaving a ledge and test delays [50,100,140] ms independently",
  },
  zh: {
    name: "土狼时间",
    meaning: "允许玩家在走出平台边缘后的一小段时间内起跳。",
    prompt: "{target} 平台跳跃踩边太难了。走出平台后 {input} 毫秒内仍允许起跳，刚好卡在边界也算。主动跳起后不能再送一次跳跃。",
    task: "离开平台后 {input} 毫秒内含边界可跳，分别测试延迟 [50,100,140] 毫秒的输入",
  },
  ja: {
    name: "コヨーテタイム",
    meaning: "足場から踏み外した直後も、わずかな時間だけジャンプを許可します。",
    prompt: "{target} で足場を離れて {input} ms 以内は境界を含め一度だけジャンプ可能にしてください。",
    task: "足場を離れて {input} ms 以内ならジャンプ可能として、[50,100,140] ms 後の入力を個別に判定して",
  },
  es: {
    name: "Tiempo de gracia al saltar",
    meaning: "Permite saltar durante un breve margen después de salir de una plataforma.",
    prompt: "En {target} permite un salto hasta {input} ms después de salir del borde, inclusive, sin habilitar doble salto.",
    task: "Admite saltos hasta {input} ms inclusive tras salir del borde y prueba por separado los retrasos [50,100,140] ms",
  },
  ko: {
    name: "코요테 타임",
    meaning: "발판 가장자리를 벗어난 직후에도 잠시 점프를 허용합니다.",
    prompt: "{target}에서 발판을 벗어난 뒤 {input}ms 경계까지 한 번만 점프할 수 있게 해 주세요.",
    task: "발판을 떠난 뒤 {input} ms까지 점프를 허용하고 [50,100,140] ms 후의 입력을 각각 판정해 줘",
  },
  fr: {
    name: "Délai de grâce du saut",
    meaning: "Un court délai autorise encore le saut après avoir quitté une plateforme.",
    prompt: "En {target} autorise un saut jusqu’à {input} ms après le bord, limite comprise, sans double saut.",
    task: "Autorise le saut jusqu’à {input} ms inclus après le bord et teste séparément les délais [50,100,140] ms",
  },
  tags: "platformer input jump Unity C# Godot GDScript",
  related: ['jump-buffer', 'variable-jump-height'],
  trial: {
    variable: "grace (ms)",
    initial: 100,
    alternatives: {"0":[false,false,false],"150":[true,true,true]},
  },
  effect: [
    "With {input} ms of grace, {passed} of 3 late jumps succeed. A jump exactly at the limit counts.",
    "宽限 {input} ms，3 次延迟起跳中有 {passed} 次成功。刚好卡在截止时刻也算成功。",
    "猶予 {input} ms で 3 回中 {passed} 回成功。期限ちょうども有効です。",
    "Con {input} ms de margen se aceptan {passed} de 3 saltos. El límite cuenta.",
    "유예 {input} ms에서 점프 3회 중 {passed}회 성공합니다. 경계 시점도 포함합니다.",
    "Avec {input} ms de marge, {passed} sauts sur 3 réussissent. La limite est incluse.",
  ],
  demo: (grace = 100) => [50, 100, 140].map(elapsed => elapsed <= grace),
  expected: [true, true, false],
} satisfies WordDefinition
