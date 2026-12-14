import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 6,
  order: 47,
  en: {
    name: "Operational Amplifier",
    meaning: "An op-amp amplifies the voltage difference between its inputs. Feedback can set a precise circuit gain.",
    prompt: "Check the {target} ideal noninverting amplifier worksheet. Compute gain from the resistor ratio and flag output estimates outside the specified supply range.",
    task: "Simulate an ideal unsaturated non-inverting op-amp with input 0.2 V, feedback resistor 9 kΩ and ground resistor 1 kΩ. Return volts",
  },
  zh: {
    name: "运算放大器",
    meaning: "运放放大两输入端的电压差，通过反馈可以精确设置电路增益。",
    prompt: "检查 {target} 理想同相运放练习页。按电阻比算增益，理论输出超出给定供电范围时提示理想模型不再适用。",
    task: "模拟未饱和的理想同相运放，输入 0.2 V，反馈电阻 9 kΩ，接地电阻 1 kΩ，返回输出电压，单位 V",
  },
  ja: {
    name: "オペアンプ",
    meaning: "二つの入力の電圧差を増幅し、帰還で回路のゲインを正確に設定できます。",
    prompt: "{target} の非反転増幅器で抵抗比から利得を求め電源範囲外に警告してください。",
    task: "入力 0.2 V、帰還抵抗 9 kΩ、接地抵抗 1 kΩ の飽和していない理想非反転増幅器で出力を V で求めて",
  },
  es: {
    name: "Amplificador operacional",
    meaning: "Amplifica la diferencia de tensión entre entradas. La realimentación permite fijar la ganancia con precisión.",
    prompt: "En {target} calcula ganancia no inversora por resistencias y avisa al exceder la alimentación.",
    task: "Simula un amplificador ideal no inversor sin saturación con entrada de 0,2 V, 9 kΩ de realimentación y 1 kΩ a tierra. Devuelve voltios",
  },
  ko: {
    name: "연산 증폭기",
    meaning: "두 입력의 전압차를 증폭합니다. 피드백으로 회로 이득을 정밀하게 정할 수 있습니다.",
    prompt: "{target} 비반전 증폭기 이득을 저항비로 구하고 전원 범위 밖이면 알려 주세요.",
    task: "입력 0.2 V, 피드백 저항 9 kΩ, 접지 저항 1 kΩ의 포화되지 않은 이상적인 비반전 증폭기 출력을 V로 구해 줘",
  },
  fr: {
    name: "Amplificateur opérationnel",
    meaning: "Il amplifie la différence de tension entre ses entrées. La contre-réaction fixe précisément le gain.",
    prompt: "En {target} calcule le gain non inverseur et signale toute sortie hors alimentation.",
    task: "Simule un montage non inverseur idéal sans saturation avec entrée à 0,2 V, 9 kΩ en contre-réaction et 1 kΩ vers la masse. Renvoie les volts",
  },
  tags: "op-amp opamp analog amplifier gain electronics SPICE",
  related: ['ohms-law', 'voltage-divider'],
  demo: () => {
    const feedback = 9
    const ground = 1
    const gain = 1 + feedback / ground
    return gain * 0.2
  },
  expected: 2,
} satisfies WordDefinition
