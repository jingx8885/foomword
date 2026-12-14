import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 35,
  en: {
    name: "Hysteresis",
    meaning: "Use different thresholds for switching on and off to avoid repeated toggles near a boundary.",
    prompt: "The {target} status light flickers near the threshold. Use separate on and off thresholds and hold its last state between them.",
    task: "Start at 0. Set output to 1 at 7 or above and 0 at 3 or below. Return a bit string for [5,7,6,4,3,5]",
  },
  zh: {
    name: "迟滞",
    meaning: "使用不同的开启与关闭阈值，避免信号在边界附近反复切换。",
    prompt: "{target} 状态灯在阈值附近闪烁。开和关用不同阈值，落在两者之间就保留原状态。",
    task: "初值为 0，达到 7 及以上置 1，降到 3 及以下置 0。返回 [5,7,6,4,3,5] 对应的输出位串",
  },
  ja: {
    name: "ヒステリシス",
    meaning: "オンとオフのしきい値を分けて境界付近での頻繁な切り替えを防ぎます。",
    prompt: "{target} で点灯と消灯の閾値を分け間では前状態を維持してください。",
    task: "初期値 0、7 以上で 1、3 以下で 0 とし、[5,7,6,4,3,5] の出力ビット列を返して",
  },
  es: {
    name: "Histéresis",
    meaning: "Dos umbrales distintos de activación y desactivación evitan cambios repetidos cerca del límite.",
    prompt: "En {target} usa umbrales separados de encendido y apagado y conserva el estado entre ellos.",
    task: "Desde 0, pon 1 en 7 o más y 0 en 3 o menos. Devuelve la cadena de bits para [5,7,6,4,3,5]",
  },
  ko: {
    name: "히스테리시스",
    meaning: "켜고 끄는 임계값을 다르게 해 경계 부근의 반복 전환을 방지합니다.",
    prompt: "{target} 표시등 켜기와 끄기 임계값을 나누고 사이는 이전 상태를 유지해 주세요.",
    task: "0으로 시작해 7 이상이면 1, 3 이하면 0으로 두고 [5,7,6,4,3,5]의 출력 비트열을 반환해 줘",
  },
  fr: {
    name: "Hystérésis",
    meaning: "Des seuils différents pour activer et désactiver évitent les basculements répétés près de la limite.",
    prompt: "En {target} distingue les seuils marche et arrêt et conserve l’état entre les deux.",
    task: "Pars de 0, passe à 1 dès 7 et à 0 à 3 ou moins. Renvoie la chaîne de bits pour [5,7,6,4,3,5]",
  },
  tags: "Schmitt trigger threshold sensor circuit embedded C",
  related: ['pid-controller', 'adc'],
  demo: () => {
    let state = 0
    return [5, 7, 6, 4, 3, 5].map(value => {
      if (value >= 7) state = 1
      if (value <= 3) state = 0
      return state
    }).join('')
  },
  expected: '011100',
} satisfies WordDefinition
