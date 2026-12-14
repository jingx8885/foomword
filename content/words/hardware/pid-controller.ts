import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 6,
  order: 36,
  en: {
    name: "PID Controller",
    meaning: "Combine current error, accumulated error and the rate of change of error to adjust an output.",
    task: "Run a discrete PID for errors [2,1,0], dt=1 and gains [2,1,1]. Start integral and previous error at 0. Accumulate before each output",
  },
  zh: {
    name: "PID 控制器",
    meaning: "综合当前误差、累计误差和误差变化率来调节输出。",
    task: "离散 PID 误差依次为 [2,1,0]，dt=1，增益 [2,1,1]，积分和前次误差初值为 0，每步先累加再输出，返回各步结果",
  },
  ja: {
    name: "PID 制御器",
    meaning: "現在の誤差、累積誤差、誤差の変化率を組み合わせて出力を調整します。",
    task: "誤差 [2,1,0]、dt=1、ゲイン [2,1,1] の離散 PID で、積分値と前回誤差を 0 から開始し、毎回積算後の出力を返して",
  },
  es: {
    name: "Controlador PID",
    meaning: "Combina el error actual, su acumulación y su tasa de cambio para ajustar la salida.",
    task: "Simula un PID discreto con errores [2,1,0], dt=1 y ganancias [2,1,1]. Inicia integral y error anterior en 0, acumula antes de cada salida y devuélvelas todas",
  },
  ko: {
    name: "PID 제어기",
    meaning: "현재 오차와 누적 오차, 오차 변화율을 조합해 출력을 조절합니다.",
    task: "오차 [2,1,0], dt=1, 이득 [2,1,1]인 이산 PID에서 적분값과 이전 오차를 0으로 시작해 매번 누적 후의 출력을 반환해 줘",
  },
  fr: {
    name: "Régulateur PID",
    meaning: "Il combine l’erreur courante, son cumul et sa vitesse de variation pour régler la sortie.",
    task: "Simule un PID discret avec erreurs [2,1,0], dt=1 et gains [2,1,1]. Initialise intégrale et erreur précédente à 0, cumule avant chaque sortie et renvoie toutes les sorties",
  },
  tags: "control loop proportional integral derivative C C++ Arduino robotics",
  related: ['hysteresis', 'adc'],
  demo: () => {
    let integral = 0
    let previous = 0
    return [2, 1, 0].map(error => {
      integral += error
      const derivative = error - previous
      previous = error
      return 2 * error + integral + derivative
    })
  },
  expected: [8, 4, 2],
} satisfies WordDefinition
