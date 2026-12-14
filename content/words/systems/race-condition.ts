import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 2,
  order: 30,
  en: {
    name: "Race Condition",
    meaning: "The result depends on how concurrent actions interleave, which can cause a lost update.",
    prompt: "Two {target} workers occasionally lose an increment. Reproduce the interleaving with a barrier, then verify the synchronized version always counts both.",
    task: "Simulate A and B both reading counter 0 before either writes. Each then stores its own read value plus 1. Return the final count",
  },
  zh: {
    name: "竞态条件",
    meaning: "结果取决于并发操作的交错顺序，可能导致某次更新丢失。",
    prompt: "{target} 两个线程偶尔少加一次。让它们同时读完再写，稳定复现后加同步，确认最终两次都计入。",
    task: "模拟 A 和 B 都先读取初值为 0 的计数器，再分别写回各自读数加 1，返回最终值",
  },
  ja: {
    name: "競合状態",
    meaning: "並行処理が入り交じる順で結果が変わり、更新が失われることもあります。",
    prompt: "{target} で同時読取を再現し、同期後は 2 回とも加算されるか確認してください。",
    task: "書き込み前に A と B がともにカウンター 0 を読み、各自が読んだ値に 1 を加えて書く。最後の値を返して",
  },
  es: {
    name: "Condición de carrera",
    meaning: "El resultado depende del orden de intercalación de las acciones concurrentes y puede perderse una actualización.",
    prompt: "En {target} reproduce dos lecturas simultáneas y verifica que la versión sincronizada cuente ambas.",
    task: "A y B leen el contador 0 antes de que nadie escriba. Cada cual almacena lo que leyó más 1. Devuelve el valor final",
  },
  ko: {
    name: "경쟁 상태",
    meaning: "동시 작업이 섞이는 순서에 따라 결과가 달라져 갱신이 사라질 수 있습니다.",
    prompt: "{target} 동시 읽기로 누락을 재현하고 동기화 후 둘 다 반영되는지 확인해 주세요.",
    task: "쓰기 전에 A와 B가 모두 카운터 0을 읽고 각자 읽은 값에 1을 더해 저장할 때 최종값을 반환해 줘",
  },
  fr: {
    name: "Condition de concurrence",
    meaning: "Le résultat dépend de l’entrelacement des actions concurrentes et une mise à jour peut se perdre.",
    prompt: "En {target} reproduis les lectures simultanées puis vérifie les deux incréments après synchronisation.",
    task: "A et B lisent le compteur 0 avant toute écriture. Chacun écrit sa lecture plus 1. Renvoie la valeur finale",
  },
  tags: "C++ Go Java Rust threads concurrency interleaving lost update",
  related: ['deadlock', 'deadlock-freedom', 'liveness'],
  demo: () => {
    let counter = 0
    const readByFirst = counter
    const readBySecond = counter
    counter = readByFirst + 1
    counter = readBySecond + 1
    return counter
  },
  expected: 1,
} satisfies WordDefinition
