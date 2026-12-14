import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Electric Current",
    meaning: "Rate of electric charge flow, measured in amperes.",
    prompt: "Add up the worst-case parallel load currents in {target}. Convert mixed A and mA readings first and compare the sum with the supply rating.",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  zh: {
    name: "电流",
    meaning: "单位时间内流过的电荷量，单位是安培。",
    prompt: "用 {target} 汇总各并联模块同时工作时的峰值电流。表里 A 和 mA 混用了，先统一单位再对照电源额定值。",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  ja: {
    name: "電流",
    meaning: "単位時間に流れる電荷量です。",
    prompt: "{target} で A と mA を揃えて並列負荷の合計を電源定格と比較してください。",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  es: {
    name: "Corriente eléctrica",
    meaning: "Carga que fluye por unidad de tiempo.",
    prompt: "Unifica A y mA en {target} y compara la suma de cargas paralelas con el límite de la fuente.",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  ko: {
    name: "전류",
    meaning: "단위 시간에 흐르는 전하량이에요.",
    prompt: "{target}로 A와 mA를 통일하고 병렬 부하 합과 공급 정격을 비교해 주세요.",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  fr: {
    name: "Courant électrique",
    meaning: "Débit de charge électrique en ampères.",
    prompt: "Convertis A et mA en {target} et compare la somme des charges en parallèle au courant nominal.",
    task: "parallel loads [12,8,30] mA → total mA",
  },
  tags: "ampere ma 电流",
  related: ['schematic', 'voltage', 'ohms-law'],
  demo: () => {
    const currents = [12,8,30]
    return currents.reduce((sum,value) => sum+value,0)
  },
  expected: 50,
} satisfies WordDefinition
