import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  en: {
    name: "Schematic",
    meaning: "Diagram showing components and their electrical connections.",
    prompt: "Check the {target} sensor board netlist against the schematic. Report any unconnected power, ground or I²C pins before layout.",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  zh: {
    name: "原理图",
    meaning: "用符号和连线表示元件及其电气连接。",
    prompt: "用 {target} 对照传感器原理图检查网表。布板前列出电源、地线和 I²C 引脚有没有漏接。",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  ja: {
    name: "回路図",
    meaning: "部品と電気的な接続を示す図です。",
    prompt: "{target} でセンサーの配線表を図面と照合し、電源や I²C の未接続を出してください。",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  es: {
    name: "Esquema eléctrico",
    meaning: "Diagrama de componentes y conexiones.",
    prompt: "Contrasta en {target} el esquema del sensor con las redes y detecta pines de alimentación o I²C sin conectar.",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  ko: {
    name: "회로도",
    meaning: "부품과 전기 연결을 나타내는 그림이에요.",
    prompt: "{target}로 센서 회로도와 넷리스트를 비교해 전원과 I²C 미연결 핀을 찾아 주세요.",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  fr: {
    name: "Schéma électrique",
    meaning: "Diagramme des composants et connexions.",
    prompt: "Compare le schéma du capteur aux réseaux en {target} et relève les broches d’alimentation ou I²C non reliées.",
    task: "required [VCC,GND,SDA,SCL] · connected [VCC,GND,SDA]",
  },
  tags: "schematics netlist circuit 电路图",
  related: ['voltage', 'current', 'ohms-law'],
  demo: () => {
    const connected = new Set(['VCC','GND','SDA'])
    return ['VCC','GND','SDA','SCL'].filter(pin => !connected.has(pin))
  },
  expected: ['SCL'],
} satisfies WordDefinition
