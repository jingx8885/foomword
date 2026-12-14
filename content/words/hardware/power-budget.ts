import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 1,
  order: 50,
  en: {
    name: "Power Budget",
    meaning: "Estimate how much power a device needs by adding the contributions of its operating modes.",
    prompt: "Estimate average {target} sensor power from active and sleep durations. Show each mode’s contribution and test the always-awake case.",
    task: "A sensor uses 100 mW while active for 20% of the time and 5 mW while asleep for the rest. Return average power in mW",
  },
  zh: {
    name: "功耗预算",
    meaning: "汇总不同工作模式的功耗贡献，估算设备需要的功率。",
    prompt: "用 {target} 根据传感器工作和休眠时长算平均功耗。分开列每种模式的贡献，再测一直不休眠的情况。",
    task: "传感器 20% 的时间工作，功耗为 100 mW，其余时间休眠，功耗为 5 mW，求平均功耗，单位 mW",
  },
  ja: {
    name: "電力予算",
    meaning: "動作モードごとの消費電力を合算して必要な電力を見積もります。",
    prompt: "{target} で動作と休止の平均電力を求め常時動作でも試してください。",
    task: "センサーが時間の 20% は 100 mW で動作し、残りは 5 mW でスリープするときの平均消費電力を mW で求めて",
  },
  es: {
    name: "Presupuesto de potencia",
    meaning: "Estima la potencia necesaria sumando las contribuciones de cada modo de funcionamiento.",
    prompt: "En {target} calcula potencia media por tiempo activo y reposo y prueba actividad continua.",
    task: "Un sensor usa 100 mW en actividad el 20% del tiempo y 5 mW en reposo el resto. Calcula la potencia media en mW",
  },
  ko: {
    name: "전력 예산",
    meaning: "동작 모드별 소비 전력을 합산해 장치에 필요한 전력을 추정합니다.",
    prompt: "{target}로 동작과 절전별 평균 소비 전력을 구하고 상시 동작도 검사해 주세요.",
    task: "센서가 시간의 20% 동안 100 mW로 동작하고 나머지는 5 mW로 절전할 때 평균 소비 전력을 mW로 구해 줘",
  },
  fr: {
    name: "Budget de puissance",
    meaning: "On estime la puissance nécessaire en additionnant les contributions des modes de fonctionnement.",
    prompt: "En {target} pondère la puissance par veille et activité et teste le fonctionnement continu.",
    task: "Un capteur consomme 100 mW en activité pendant 20 % du temps et 5 mW en veille le reste. Calcule la puissance moyenne en mW",
  },
  tags: "power consumption embedded battery sleep current MCU energy",
  related: ['pcb', 'ohms-law'],
  demo: () => {
    const activeFraction = 0.2
    return 100 * activeFraction + 5 * (1 - activeFraction)
  },
  expected: 24,
} satisfies WordDefinition
