import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 10,
  order: 15,
  en: {
    name: "Coyote Time",
    meaning: "Give the player a short window to jump after walking off a ledge.",
    task: "Allow jumping for up to 100 ms after leaving a ledge and test delays [50,100,140] ms independently",
  },
  zh: {
    name: "土狼时间",
    meaning: "允许玩家在走出平台边缘后的一小段时间内起跳。",
    task: "离开平台后 100 毫秒内含边界可跳，分别测试延迟 [50,100,140] 毫秒的输入",
  },
  ja: {
    name: "コヨーテタイム",
    meaning: "足場から踏み外した直後も、わずかな時間だけジャンプを許可します。",
    task: "足場を離れて 100 ms 以内ならジャンプ可能として、[50,100,140] ms 後の入力を個別に判定して",
  },
  es: {
    name: "Tiempo de gracia al saltar",
    meaning: "Permite saltar durante un breve margen después de salir de una plataforma.",
    task: "Admite saltos hasta 100 ms inclusive tras salir del borde y prueba por separado los retrasos [50,100,140] ms",
  },
  ko: {
    name: "코요테 타임",
    meaning: "발판 가장자리를 벗어난 직후에도 잠시 점프를 허용합니다.",
    task: "발판을 떠난 뒤 100 ms까지 점프를 허용하고 [50,100,140] ms 후의 입력을 각각 판정해 줘",
  },
  fr: {
    name: "Délai de grâce du saut",
    meaning: "Un court délai autorise encore le saut après avoir quitté une plateforme.",
    task: "Autorise le saut jusqu’à 100 ms inclus après le bord et teste séparément les délais [50,100,140] ms",
  },
  tags: "platformer input jump Unity C# Godot GDScript",
  related: ['jump-buffer', 'variable-jump-height'],
  trial: {
    variable: "grace (ms)",
    initial: 100,
    alternatives: {"0":[false,false,false],"150":[true,true,true]},
  },
  demo: (grace = 100) => [50, 100, 140].map(elapsed => elapsed <= grace),
  expected: [true, true, false],
} satisfies WordDefinition
