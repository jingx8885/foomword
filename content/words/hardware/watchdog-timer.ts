import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 3,
  order: 14,
  en: {
    name: "Watchdog Timer",
    meaning: "A timer can signal a stalled program if the program stops refreshing it in time.",
    prompt: "Replay {target} sensor task heartbeat timestamps against a 100 ms watchdog timeout and identify the first missed deadline in the simulator.",
    task: "Simulate a 100 ms timeout. Return the first expiry time in ms for refreshes scheduled at [0,60,145,280] ms",
  },
  zh: {
    name: "看门狗定时器",
    meaning: "若程序未按时刷新定时器，超时信号可提示程序可能已停滞。",
    prompt: "用 {target} 在传感器模拟器里回放任务心跳，按 100 毫秒看门狗超时设置找第一次错过的时间点。",
    task: "模拟 100 ms 超时，刷新时刻为 [0,60,145,280] ms，返回首次超时的毫秒时刻",
  },
  ja: {
    name: "ウォッチドッグタイマー",
    meaning: "定期的な更新が途絶えるとタイマーがプログラムの停止を知らせます。",
    prompt: "{target} のセンサー教材で 100 ms の監視期限を最初に超える時刻を示してください。",
    task: "タイムアウトが 100 ms、更新予定が [0,60,145,280] ms のとき最初のタイムアウト時刻を ms で返して",
  },
  es: {
    name: "Temporizador de vigilancia",
    meaning: "El temporizador puede avisar de un bloqueo si el programa deja de renovarlo a tiempo.",
    prompt: "En {target} reproduce latidos del sensor y localiza el primer plazo de 100 ms incumplido.",
    task: "Simula un plazo de 100 ms con renovaciones en [0,60,145,280] ms. Devuelve el primer vencimiento en ms",
  },
  ko: {
    name: "워치독 타이머",
    meaning: "프로그램이 제때 갱신하지 않으면 타이머가 정지 가능성을 알립니다.",
    prompt: "{target} 센서 시뮬레이터에서 하트비트를 재생하고 100ms를 처음 넘긴 때를 찾아 주세요.",
    task: "제한 시간이 100 ms이고 갱신 예정 시각이 [0,60,145,280] ms일 때 첫 만료 시각을 ms로 구해 줘",
  },
  fr: {
    name: "Chien de garde",
    meaning: "Le temporisateur signale un blocage possible si le programme cesse de le réarmer à temps.",
    prompt: "En {target} rejoue les battements du capteur et repère le premier dépassement de 100 ms.",
    task: "Simule un délai de 100 ms et des réarmements à [0,60,145,280] ms. Renvoie la première expiration en ms",
  },
  tags: "watchdog WDT embedded C Rust MCU timeout",
  related: ['interrupt', 'rtos'],
  demo: () => {
    const refreshes = [0, 60, 145, 280]
    for (const [index, time] of refreshes.entries()) {
      const deadline = time + 100
      if ((refreshes[index + 1] ?? Infinity) >= deadline) return deadline
    }
  },
  expected: 245,
} satisfies WordDefinition
