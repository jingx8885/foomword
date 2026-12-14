import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 4,
  en: {
    name: "Button Debouncing",
    meaning: "A mechanical contact can switch rapidly while settling. Wait for stable samples before accepting a change.",
    prompt: "One press creates several {target} menu actions. Require three identical samples before changing stable state and test a bouncing release.",
    task: "Start at 0 and accept changes only after three matching readings. Return filtered bits for 01011100",
  },
  zh: {
    name: "按键消抖",
    meaning: "机械触点切换时可能短暂反复通断，等连续采样稳定后再接受变化。",
    prompt: "{target} 菜单按一下会跳好几项。连续三次采样一致再更新稳定状态，松手抖动也加测试。",
    task: "初值为 0，连续三次读到相同电平才更新，返回 01011100 的滤波位串",
  },
  ja: {
    name: "チャタリング除去",
    meaning: "機械接点が安定するまで待ち、短時間の誤った切り替わりを除きます。",
    prompt: "{target} で 3 回一致後に状態を更新し、離す時のチャタリングも試してください。",
    task: "初期値 0 で同じ値を 3 回連続で読んだときだけ更新し、01011100 の処理後のビット列を返して",
  },
  es: {
    name: "Antirrebote de pulsadores",
    meaning: "Los contactos pueden rebotar. Esperar varias lecturas estables evita cambios espurios.",
    prompt: "En {target} exige tres muestras iguales y prueba rebotes al soltar.",
    task: "Desde 0, acepta cambios solo tras tres lecturas iguales seguidas. Devuelve la cadena filtrada para 01011100",
  },
  ko: {
    name: "버튼 디바운싱",
    meaning: "기계식 접점이 튀는 동안 기다렸다가 안정된 값만 반영합니다.",
    prompt: "{target}에서 세 번 연속 같은 입력만 반영하고 뗄 때 채터링도 확인해 주세요.",
    task: "0에서 시작해 연속 세 번 같은 값을 읽어야 갱신하고 01011100의 필터링된 비트열을 반환해 줘",
  },
  fr: {
    name: "Anti-rebond de bouton",
    meaning: "Attendre des mesures stables élimine les changements parasites dus aux rebonds du contact.",
    prompt: "En {target} exige trois lectures identiques et teste le rebond au relâchement.",
    task: "Pars de 0, accepte un changement après trois lectures identiques consécutives et renvoie la chaîne filtrée de 01011100",
  },
  tags: "Arduino GPIO debounce C C++ sampling embedded",
  related: ['debounce', 'throttle', 'gpio', 'pull-up-resistor', 'rising-edge'],
  demo: () => {
    const samples = '01011100'
    let stable = '0'
    return [...samples].map((bit, index) => {
      if (index >= 2 && samples.slice(index - 2, index + 1) === bit.repeat(3)) stable = bit
      return stable
    }).join('')
  },
  expected: '00000111',
} satisfies WordDefinition
