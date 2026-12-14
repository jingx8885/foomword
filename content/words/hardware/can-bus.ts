import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 8,
  order: 38,
  en: {
    name: "CAN Bus",
    meaning: "Multiple controllers share a message bus. Among standard data frames, the lowest identifier wins arbitration.",
    prompt: "In the {target} classroom bus simulator, order simultaneous standard CAN data frames by identifier. Display the first frame and queue the remainder.",
    task: "In a simulation, three standard CAN data frames start together with IDs [320,144,208]. Return the winning ID",
  },
  zh: {
    name: "CAN 总线",
    meaning: "多个控制器共享消息总线。标准数据帧同时发送时，标识符最小者获得发送权。",
    prompt: "{target} 总线课堂模拟器里，标准 CAN 数据帧同时到达时按标识符排优先级，显示首先发送的帧，其他留在队列。",
    task: "模拟三个标准 CAN 数据帧同时发送，标识符为 [320,144,208]，返回仲裁获胜的标识符",
  },
  ja: {
    name: "CAN バス",
    meaning: "複数のコントローラーでバスを共有し、標準データフレーム間では最小の ID が調停に勝ちます。",
    prompt: "{target} の教材で同時に出た標準 CAN データを ID 順に並べ残りを待機させてください。",
    task: "標準 CAN データフレーム [320,144,208] が同時に送信を始めたときの勝者の ID を模擬して返して",
  },
  es: {
    name: "Bus CAN",
    meaning: "Varios controladores comparten el bus. Entre tramas estándar de datos gana el identificador menor.",
    prompt: "En el simulador de {target} ordena tramas CAN estándar simultáneas por ID y deja las demás en cola.",
    task: "Simula tres tramas de datos CAN estándar con ID [320,144,208] que empiezan a la vez y devuelve el ID ganador",
  },
  ko: {
    name: "CAN 버스",
    meaning: "여러 컨트롤러가 버스를 공유하며 표준 데이터 프레임 중 가장 작은 ID가 중재에서 이깁니다.",
    prompt: "{target} 교육 시뮬레이터에서 동시 표준 CAN 프레임을 ID순으로 정렬하고 나머지는 대기시켜 주세요.",
    task: "ID가 [320,144,208]인 표준 CAN 데이터 프레임이 동시에 전송을 시작하는 상황을 모의 실행해 이긴 ID를 반환해 줘",
  },
  fr: {
    name: "Bus CAN",
    meaning: "Plusieurs contrôleurs partagent le bus. Parmi les trames de données standard, le plus petit identifiant l’emporte.",
    prompt: "Dans le simulateur en {target} classe les trames CAN standard simultanées par ID et garde les suivantes en file.",
    task: "Simule le départ simultané de trois trames de données CAN standard d’identifiants [320,144,208] et renvoie l’identifiant gagnant",
  },
  tags: "controller area network bus arbitration C embedded MCU",
  related: ['i2c', 'spi', 'uart'],
  demo: () => Math.min(...[320, 144, 208]),
  expected: 144,
} satisfies WordDefinition
