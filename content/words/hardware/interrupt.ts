import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 10,
  order: 12,
  en: {
    name: "Interrupt",
    meaning: "A hardware event can temporarily redirect the processor to a special handler.",
    task: "Simulate a handler that increments a zeroed counter only on timer interrupts in [timer,pin,timer,timer]",
  },
  zh: {
    name: "中断",
    meaning: "硬件事件可让处理器暂时转去执行专用处理函数。",
    task: "模拟中断处理函数，计数器初值为 0，仅在 timer 中断时加一，求 [timer,pin,timer,timer] 后的计数",
  },
  ja: {
    name: "割り込み",
    meaning: "ハードウェアイベントでプロセッサが一時的に専用処理へ移ります。",
    task: "初期値 0 のカウンターを timer 割り込みだけで増やし、[timer,pin,timer,timer] 後の値を返して",
  },
  es: {
    name: "Interrupción",
    meaning: "Un evento de hardware puede desviar temporalmente el procesador a una rutina específica.",
    task: "Desde 0 incrementa un contador solo en interrupciones timer y devuelve su valor tras [timer,pin,timer,timer]",
  },
  ko: {
    name: "인터럽트",
    meaning: "하드웨어 이벤트가 발생하면 프로세서가 잠시 전용 처리 루틴을 실행합니다.",
    task: "초깃값 0에서 timer 인터럽트만 세고 [timer,pin,timer,timer] 후의 카운트를 반환해 줘",
  },
  fr: {
    name: "Interruption",
    meaning: "Un événement matériel peut dévier provisoirement le processeur vers une routine dédiée.",
    task: "Depuis 0, incrémente un compteur uniquement sur interruption timer et renvoie sa valeur après [timer,pin,timer,timer]",
  },
  tags: "IRQ ISR C C++ Rust embedded MCU",
  related: ['watchdog-timer', 'rtos'],
  demo: () => {
    let count = 0
    const onTimer = () => { count++ }
    for (const event of ['timer', 'pin', 'timer', 'timer']) if (event === 'timer') onTimer()
    return count
  },
  expected: 3,
} satisfies WordDefinition
