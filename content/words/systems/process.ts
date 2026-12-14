import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  phaseOrder: 4,
  order: 23,
  en: {
    name: "Process",
    meaning: "An instance of a running program has its own address space and operating system resources.",
    task: "Model two isolated processes with private counts of 5. Increment only the first by 2 and return both counts",
  },
  zh: {
    name: "进程",
    meaning: "正在运行的程序实例，拥有独立的地址空间和操作系统资源。",
    task: "模拟两个隔离进程，私有计数都从 5 开始，仅第一个加 2，返回两个计数",
  },
  ja: {
    name: "プロセス",
    meaning: "実行中のプログラムのインスタンスで、固有のアドレス空間と OS 資源を持ちます。",
    task: "独立した 2 プロセスが各自カウンター 5 を持ち、最初だけ 2 増やした後の両方の値を返して",
  },
  es: {
    name: "Proceso",
    meaning: "Es un programa en ejecución con espacio de direcciones y recursos del sistema propios.",
    task: "Simula dos procesos aislados con contadores privados en 5, suma 2 solo al primero y devuelve ambos valores",
  },
  ko: {
    name: "프로세스",
    meaning: "실행 중인 프로그램 인스턴스로, 자신만의 주소 공간과 운영체제 자원을 가집니다.",
    task: "별도 카운터가 각각 5인 두 프로세스 중 첫 번째만 2 증가시키고 두 값을 반환해 줘",
  },
  fr: {
    name: "Processus",
    meaning: "Cette instance de programme en exécution possède son espace d’adressage et ses ressources système.",
    task: "Simule deux processus isolés avec chacun un compteur privé à 5, ajoute 2 au premier seul et renvoie les deux valeurs",
  },
  tags: "Linux OS kernel C Python fork address space isolation",
  related: ['thread', 'context-switch', 'round-robin'],
  demo: () => {
    const first = { count: 5 }
    const second = { ...first }
    first.count += 2
    return [first.count, second.count]
  },
  expected: [7, 5],
} satisfies WordDefinition
