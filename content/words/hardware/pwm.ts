import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 3,
  order: 1,
  en: {
    name: "PWM",
    meaning: "Vary the fraction of each period spent high to control the average output of a digital pin.",
    prompt: "Set the {target} LED simulator to {input}% duty. Draw two eight-tick periods and confirm the high time changes without changing frequency.",
    task: "Simulate two 8-tick periods at {input}% duty. Start each period high and return the 16 bits as a string",
  },
  zh: {
    name: "脉宽调制",
    meaning: "调节每个周期内高电平所占的比例，控制数字引脚的平均输出。",
    prompt: "把 {target} 调光模拟器的 PWM 占空比设成 {input}%。画出两个 8 拍周期，检查高电平时长变了，频率没变。",
    task: "模拟两个周期，每周期 8 拍，占空比 {input}%，每周期从高电平开始，返回 16 位字符串",
  },
  ja: {
    name: "パルス幅変調",
    meaning: "周期ごとの High の割合を変えてデジタル出力の平均値を調整します。",
    prompt: "{target} の LED をデューティ比 {input}% にし 8 拍を 2 周期描いて周波数を確認してください。",
    task: "1 周期 8 拍、デューティ比 {input}% で 2 周期を模擬して。各周期は High で始め、16 ビットの文字列を返して",
  },
  es: {
    name: "Modulación por ancho de pulsos",
    meaning: "Variar la fracción de cada periodo en nivel alto permite controlar la salida media de un pin.",
    prompt: "Ajusta en {target} el LED al {input}% y comprueba dos periodos de ocho pulsos sin cambiar frecuencia.",
    task: "Simula dos periodos de 8 pulsos al {input}% de ciclo de trabajo. Empieza cada periodo en alto y devuelve una cadena de 16 bits",
  },
  ko: {
    name: "펄스 폭 변조",
    meaning: "주기마다 높은 전압을 유지하는 시간의 비율을 바꿔 핀의 평균 출력을 조절합니다.",
    prompt: "{target} LED 듀티비를 {input}%로 두고 8틱 두 주기의 주파수가 유지되는지 확인해 주세요.",
    task: "주기당 8틱, 듀티비 {input}%로 두 주기를 모의 실행해 줘. 매 주기를 높은 레벨로 시작하고 16비트 문자열을 반환해 줘",
  },
  fr: {
    name: "Modulation de largeur d’impulsion",
    meaning: "La fraction de chaque période à l’état haut permet de régler la sortie moyenne d’une broche.",
    prompt: "En {target} règle la LED à {input}% et trace deux périodes de huit ticks à fréquence constante.",
    task: "Simule deux périodes de 8 tops avec un rapport cyclique de {input} %. Commence chaque période à l’état haut et renvoie une chaîne de 16 bits",
  },
  tags: "Arduino C C++ MicroPython Verilog pulse width modulation duty cycle LED",
  related: ['duty-cycle', 'timer-prescaler'],
  trial: {
    variable: "duty (%)",
    initial: 25,
    alternatives: {"50":"1111000011110000","75":"1111110011111100"},
  },
  effect: [
    "The LED is on for {input}% of each cycle. Each cycle still lasts 8 ticks.",
    "每周期亮灯时间占 {input}%，周期长度仍是 8 拍。1 表示亮，0 表示灭。",
    "点灯時間は {input}%。周期は 8 クロックのままです。",
    "El LED se enciende el {input}% del ciclo. El periodo sigue siendo de 8 pulsos.",
    "점등 비율은 {input}%이고 주기는 8틱으로 유지됩니다.",
    "La LED reste allumée {input}% du temps. Chaque période dure toujours 8 tops.",
  ],
  demo: (duty = 25) => {
    const period = 8
    const high = period * duty / 100
    return Array.from({ length: period * 2 }, (_value, tick) => Number(tick % period < high)).join('')
  },
  expected: '1100000011000000',
} satisfies WordDefinition
