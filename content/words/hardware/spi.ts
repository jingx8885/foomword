import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 3,
  order: 9,
  en: {
    name: "SPI",
    meaning: "A shared clock can shift one bit out and one bit in at the same time.",
    prompt: "Our {target} SPI timing estimate double-counts full duplex. Count simultaneous transmit and receive bits once and report wire time separately from setup.",
    task: "For a full-duplex transfer of 12 bytes each way at 2 MHz, one bit per direction per cycle, return elapsed microseconds without gaps",
  },
  zh: {
    name: "串行外设接口",
    meaning: "共用时钟同步数据移位，可同时发送和接收一位数据。",
    prompt: "{target} SPI 传输耗时估算把全双工算了两遍。同时收发共用时钟，按实际时钟数算总线时间，准备时间另列。",
    task: "2 MHz 时钟下双向同时各传 12 字节，每周期每方向一位，无间隔，求耗时微秒数",
  },
  ja: {
    name: "SPI 通信",
    meaning: "共通クロックに合わせて送受信を同時に 1 ビットずつ行えます。",
    prompt: "{target} の SPI 同時送受信を二重に数えず準備時間を分けてください。",
    task: "2 MHz で各方向に 1 周期 1 ビット、各 12 バイトを休止なしで同時送受信する時間を µs で求めて",
  },
  es: {
    name: "Interfaz periférica serie",
    meaning: "Un reloj compartido permite enviar y recibir un bit a la vez de forma simultánea.",
    prompt: "En {target} cuenta una vez los ciclos SPI simultáneos y separa la preparación.",
    task: "Calcula en µs el tiempo sin pausas para enviar y recibir simultáneamente 12 bytes por sentido a 2 MHz, un bit por sentido y ciclo",
  },
  ko: {
    name: "직렬 주변장치 인터페이스",
    meaning: "공유 클록에 맞춰 한 비트씩 동시에 송수신할 수 있습니다.",
    prompt: "{target} SPI 동시 송수신 클록을 한 번만 세고 준비 시간을 분리해 주세요.",
    task: "2 MHz에서 방향별로 한 주기당 1비트씩 쉬지 않고 양방향으로 각각 12바이트를 동시에 보낼 때 걸리는 시간을 µs로 구해 줘",
  },
  fr: {
    name: "Interface périphérique série",
    meaning: "Une horloge partagée permet d’émettre et de recevoir simultanément un bit.",
    prompt: "En {target} compte une seule fois les cycles SPI simultanés et sépare la préparation.",
    task: "Calcule la durée en µs pour échanger simultanément 12 octets par sens à 2 MHz, un bit par sens et par cycle sans pause",
  },
  tags: "SCLK MOSI MISO Arduino embedded C C++ serial peripheral interface",
  related: ['i2c', 'uart', 'can-bus'],
  demo: () => {
    const cycles = 12 * 8
    return cycles / 2_000_000 * 1_000_000
  },
  expected: 48,
} satisfies WordDefinition
