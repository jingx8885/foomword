import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 4,
  order: 32,
  en: {
    name: "Voltage Divider",
    meaning: "Two series resistors produce a fraction of the input voltage at their junction when unloaded.",
    prompt: "Our {target} sensor calculator swapped the top and bottom resistors. Recompute the unloaded output and test equal resistors for half supply.",
    task: "Model an unloaded 6 V divider with 2 kΩ on top and 1 kΩ to ground. Return the midpoint voltage in V",
  },
  zh: {
    name: "分压器",
    meaning: "两个串联电阻在无负载时，可从中点获得按比例分割的输入电压。",
    prompt: "{target} 传感器计算器把上下分压电阻写反了。按空载重算，用两个相同电阻验证输出正好是电源一半。",
    task: "模拟无负载的 6 V 分压器，上端 2 kΩ，下端 1 kΩ 接地，求中点电压，单位 V",
  },
  ja: {
    name: "分圧回路",
    meaning: "直列抵抗二つの中点では、無負荷時に入力電圧の一部を取り出せます。",
    prompt: "{target} の上下抵抗を直し同じ値で無負荷出力が半分になるか確認してください。",
    task: "無負荷で 6 V、上側 2 kΩ、接地側 1 kΩ の分圧回路の中点電圧を V で求めて",
  },
  es: {
    name: "Divisor de tensión",
    meaning: "Dos resistencias en serie sin carga dan una fracción de la tensión de entrada en su unión.",
    prompt: "Corrige en {target} el divisor sin carga y prueba resistencias iguales para obtener la mitad.",
    task: "Simula un divisor sin carga de 6 V con 2 kΩ arriba y 1 kΩ a tierra. Devuelve la tensión intermedia en V",
  },
  ko: {
    name: "전압 분배기",
    meaning: "부하가 없을 때 직렬 저항 두 개의 중간점에서 입력 전압의 일부를 얻습니다.",
    prompt: "{target} 분압기 위아래 저항을 확인하고 같은 저항에서 무부하 출력이 절반인지 보세요.",
    task: "무부하 6 V 분배기에서 위쪽 2 kΩ, 접지 쪽 1 kΩ일 때 중간점 전압을 V로 구해 줘",
  },
  fr: {
    name: "Pont diviseur de tension",
    meaning: "À vide, deux résistances en série donnent à leur jonction une fraction de la tension d’entrée.",
    prompt: "Corrige en {target} le pont à vide et vérifie la demi-tension à résistances égales.",
    task: "Simule un pont à vide sous 6 V avec 2 kΩ en haut et 1 kΩ vers la masse. Donne la tension au point milieu en V",
  },
  tags: "resistor circuit SPICE analog electronics",
  related: ['ohms-law', 'operational-amplifier'],
  demo: () => {
    const upper = 2
    const lower = 1
    return 6 * lower / (upper + lower)
  },
  expected: 2,
} satisfies WordDefinition
