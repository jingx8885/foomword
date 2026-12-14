import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "CUDA Event",
    meaning: "A marker in a CUDA stream used for timing or dependencies.",
    prompt: "Our {target} benchmark only times the kernel launch. Put CUDA events around the kernel in the same stream and wait for the stop event before reading elapsed time.",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  zh: {
    name: "CUDA 事件",
    meaning: "插入流中的标记，可用于计时或建立执行依赖。",
    prompt: "{target} 基准测到的好像只有提交耗时。在同一条流的核函数前后各记一个事件，等结束事件完成再读耗时。",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  ja: {
    name: "CUDA イベント",
    meaning: "計時や依存関係に使うストリーム内の目印です。",
    prompt: "{target} の計測が起動時間だけです。同一ストリームのカーネル前後にイベントを置き、終了を待って時間を読んでください。",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  es: {
    name: "Evento CUDA",
    meaning: "Marca en un flujo para medir tiempos o establecer dependencias.",
    prompt: "La prueba en {target} solo mide el lanzamiento. Pon eventos antes y después en el mismo flujo y espera al último para medir.",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  ko: {
    name: "CUDA 이벤트",
    meaning: "시간이나 의존성을 표시하는 스트림 내 지점이에요.",
    prompt: "{target} 벤치마크가 실행 요청 시간만 재요. 같은 스트림에서 커널 앞뒤에 이벤트를 기록하고 종료 이벤트 뒤에 시간을 읽어 주세요.",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  fr: {
    name: "Événement CUDA",
    meaning: "Repère dans un flux pour mesurer une durée ou poser une dépendance.",
    prompt: "Le test en {target} ne mesure que le lancement. Encadre le noyau de deux événements dans le même flux et attends le dernier pour lire la durée.",
    task: "start = 1.25 ms · stop = 4.75 ms · elapsed = ?",
  },
  tags: "cuda c++ nvidia gpu cudaEventRecord cudaEventElapsedTime timing 事件 计时",
  related: ['cuda-stream', 'synchronization', 'race-check'],
  demo: () => {
    const startMs = 1.25
    const stopMs = 4.75
    return stopMs - startMs
  },
  expected: 3.5,
} satisfies WordDefinition
