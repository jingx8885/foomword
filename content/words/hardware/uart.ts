import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 4,
  order: 10,
  en: {
    name: "UART",
    meaning: "Send bytes without a shared clock, framing each one with start and stop bits.",
    prompt: "Our {target} UART viewer renders data bits backwards. Show an 8N1 frame in transmission order, labeling start and stop bits around the LSB-first payload.",
    task: "Encode 0x41 as an 8N1 frame in time order with start 0, eight data bits least significant first and stop 1",
  },
  zh: {
    name: "通用异步收发器",
    meaning: "无需共享时钟，通过起始位和停止位划分每个字节。",
    prompt: "{target} 串口查看器把数据位顺序画反了。按 8N1 实际发送顺序展示，标出起止位和低位先发的数据段。",
    task: "按发送顺序把 0x41 编成 8N1 帧，起始位 0，八位数据低位先发，停止位 1",
  },
  ja: {
    name: "UART 通信",
    meaning: "共有クロックを使わず、開始ビットと停止ビットで各バイトを区切ります。",
    prompt: "{target} で UART 8N1 を下位ビット先頭で描き開始と停止を示してください。",
    task: "0x41 を送信順の 8N1 フレームにして。開始 0、下位ビットからデータ 8 ビット、停止 1 とする",
  },
  es: {
    name: "Transmisor y receptor asíncrono universal",
    meaning: "Envía bytes sin reloj común y los delimita con bits de inicio y parada.",
    prompt: "Dibuja en {target} UART 8N1 con el bit menor primero e indica inicio y parada.",
    task: "Codifica 0x41 como trama 8N1 en orden temporal con inicio 0, ocho bits desde el menos significativo y parada 1",
  },
  ko: {
    name: "범용 비동기 송수신기",
    meaning: "공유 클록 없이 시작 비트와 정지 비트로 각 바이트를 구분합니다.",
    prompt: "{target} UART 8N1 프레임을 하위 비트부터 그리고 시작과 정지를 표시해 주세요.",
    task: "0x41을 시작 0, 최하위 비트부터 데이터 8비트, 정지 1 순으로 8N1 프레임에 인코딩해 줘",
  },
  fr: {
    name: "Émetteur-récepteur asynchrone universel",
    meaning: "Des bits de départ et d’arrêt délimitent chaque octet sans horloge commune.",
    prompt: "En {target} trace UART 8N1 bit faible en premier et marque début et arrêt.",
    task: "Encode 0x41 en trame 8N1 dans l’ordre temporel avec départ 0, huit bits de poids faible à fort et arrêt 1",
  },
  tags: "serial C Rust embedded Arduino Python asynchronous TX RX",
  related: ['i2c', 'spi', 'can-bus', 'baud-rate', 'parity-bit', 'manchester-encoding'],
  demo: () => {
    const data = (0x41).toString(2).padStart(8, '0')
    return '0' + [...data].reverse().join('') + '1'
  },
  expected: '0100000101',
} satisfies WordDefinition
