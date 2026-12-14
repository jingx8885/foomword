import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 41,
  en: {
    name: "Duty Cycle",
    meaning: "The fraction of a signal period spent in the active state, often expressed as a percentage.",
    prompt: "Measure the actual LED duty cycle from a complete {target} period. Compare high time to total time and flag deviations from the requested setting.",
    task: "Each bit in 11100000 covers the same time in one period. Return the percentage spent high as a number",
  },
  zh: {
    name: "占空比",
    meaning: "一个信号周期内有效状态所占的时间比例，常用百分数表示。",
    prompt: "用 {target} 从完整周期波形反算 LED 实际占空比。高电平时长除以总时长，标出和设定值的偏差。",
    task: "一个周期内等时长的各段电平为 11100000，返回高电平所占的百分数值",
  },
  ja: {
    name: "デューティ比",
    meaning: "1 周期中に信号が有効になる時間の割合で、通常は百分率で表します。",
    prompt: "{target} で 1 周期の高レベル時間から実測デューティ比を出し設定と比べてください。",
    task: "1 周期を等間隔で 11100000 としたとき、High の割合を百分率の数値で返して",
  },
  es: {
    name: "Ciclo de trabajo",
    meaning: "Es la fracción del periodo en que la señal está activa, normalmente expresada en porcentaje.",
    prompt: "En {target} calcula el ciclo útil de un periodo completo y compara con el valor configurado.",
    task: "Los bits de 11100000 duran lo mismo y cubren un periodo. Devuelve el porcentaje en alto como número",
  },
  ko: {
    name: "듀티비",
    meaning: "한 주기에서 신호가 활성 상태인 시간의 비율로 주로 백분율로 나타냅니다.",
    prompt: "{target}에서 전체 주기의 고레벨 비율을 구해 설정값과 비교해 주세요.",
    task: "한 주기를 같은 간격으로 나타낸 11100000에서 높은 레벨의 비율을 백분율 숫자로 반환해 줘",
  },
  fr: {
    name: "Rapport cyclique",
    meaning: "C’est la fraction de la période pendant laquelle le signal est actif, souvent exprimée en pourcentage.",
    prompt: "En {target} calcule le rapport cyclique sur une période complète et compare à la consigne.",
    task: "Les bits de 11100000 ont la même durée et couvrent une période. Renvoie le pourcentage à l’état haut sous forme de nombre",
  },
  tags: "PWM LED signal digital timing Arduino C",
  related: ['pwm', 'timer-prescaler'],
  demo: () => {
    const period = '11100000'
    const high = [...period].filter(bit => bit === '1').length
    return 100 * high / period.length
  },
  expected: 37.5,
} satisfies WordDefinition
