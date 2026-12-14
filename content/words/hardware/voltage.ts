import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Voltage",
    meaning: "Electric potential difference between two points, in volts.",
    prompt: "Flag sensor supply readings outside 3.2–3.4 V in {target}. Accept values exactly on either boundary and include timestamps.",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  zh: {
    name: "电压",
    meaning: "两点之间的电势差，单位是伏特。",
    prompt: "用 {target} 标出传感器供电低于 3.2 V 或高于 3.4 V 的记录。上下限本身算正常，异常值要带时间戳。",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  ja: {
    name: "電圧",
    meaning: "二点間の電位差で単位はボルトです。",
    prompt: "{target} で 3.2～3.4 V の範囲外だけ時刻付きで報告してください。",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  es: {
    name: "Tensión",
    meaning: "Diferencia de potencial en voltios.",
    prompt: "En {target} marca con hora las lecturas fuera de 3.2–3.4 V y acepta los límites.",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  ko: {
    name: "전압",
    meaning: "두 지점의 전위차이며 단위는 볼트예요.",
    prompt: "{target}로 3.2~3.4V를 벗어난 시각을 기록하고 경계값은 허용해 주세요.",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  fr: {
    name: "Tension",
    meaning: "Différence de potentiel en volts.",
    prompt: "En {target} horodate les mesures hors de 3,2 à 3,4 V en acceptant les bornes.",
    task: "V = [3.1,3.3,3.6] · 3.2 ≤ V ≤ 3.4",
  },
  tags: "volts potential 电压",
  related: ['schematic', 'current', 'ohms-law'],
  demo: () => {
    return [3.1,3.3,3.6].map(volts => volts>=3.2 && volts<=3.4)
  },
  expected: [false,true,false],
} satisfies WordDefinition
