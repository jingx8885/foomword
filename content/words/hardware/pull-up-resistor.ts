import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 3,
  en: {
    name: "Pull-up Resistor",
    meaning: "A resistor to the supply keeps an undriven input high. A switch to ground can pull it low.",
    prompt: "Our {target} button UI shows pressed while idle. Account for the pull-up and map a grounded input to pressed in one place.",
    task: "Simulate a pull-up input with a switch to ground. Return 0/1 readings for [open,closed,closed,open]",
  },
  zh: {
    name: "上拉电阻",
    meaning: "通过电阻将未驱动的输入保持为高电平，接地开关闭合时可把它拉低。",
    prompt: "{target} 按键界面没按就显示按下。考虑上拉电阻，把接地的低电平统一转换成按下状态。",
    task: "模拟带上拉电阻的输入，开关接地。按 [断开,闭合,闭合,断开] 返回 0 或 1 读数",
  },
  ja: {
    name: "プルアップ抵抗",
    meaning: "電源につないだ抵抗が入力を高く保ち、接地スイッチを閉じると低くなります。",
    prompt: "{target} のプルアップ入力で低レベルを押下として扱ってください。",
    task: "プルアップ入力と接地スイッチを模擬して [開,閉,閉,開] の読み値を 0 と 1 で返して",
  },
  es: {
    name: "Resistencia de polarización positiva",
    meaning: "Una resistencia a la alimentación mantiene la entrada alta y un interruptor a tierra puede bajarla.",
    prompt: "En {target} interpreta como pulsado el nivel bajo de la entrada con pull-up.",
    task: "Simula una entrada con pull-up e interruptor a tierra. Devuelve lecturas 0 o 1 para [abierto,cerrado,cerrado,abierto]",
  },
  ko: {
    name: "풀업 저항",
    meaning: "전원에 연결한 저항이 입력을 높게 유지하고 접지 스위치를 닫으면 낮아집니다.",
    prompt: "{target} 풀업 입력의 낮은 레벨을 눌림으로 처리해 주세요.",
    task: "풀업 입력과 접지 스위치를 모의 실행해 [열림,닫힘,닫힘,열림]의 0 또는 1 값을 반환해 줘",
  },
  fr: {
    name: "Résistance de tirage au positif",
    meaning: "La résistance reliée à l’alimentation maintient l’entrée haute. Un interrupteur vers la masse peut la ramener au niveau bas.",
    prompt: "En {target} traduis le niveau bas de l’entrée avec rappel haut en appui.",
    task: "Simule une entrée avec tirage au positif et interrupteur vers la masse. Renvoie les lectures 0 ou 1 pour [ouvert,fermé,fermé,ouvert]",
  },
  tags: "Arduino C INPUT_PULLUP button GPIO circuit",
  related: ['gpio', 'button-debouncing', 'rising-edge'],
  demo: () => ['open', 'closed', 'closed', 'open'].map(state => Number(state === 'open')),
  expected: [1, 0, 0, 1],
} satisfies WordDefinition
