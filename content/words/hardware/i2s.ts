import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 7,
  order: 37,
  en: {
    name: "I2S",
    meaning: "A serial audio interface uses a bit clock and a word-select signal to separate the channels.",
    prompt: "Calculate the {target} I²S bit clock from sample rate, channel count and slot width. A 24-bit sample in a 32-bit slot must use the slot width.",
    task: "Compute the I²S bit clock in Hz at 48 kHz with two 32-bit slots per audio frame",
  },
  zh: {
    name: "I²S 数字音频总线",
    meaning: "串行音频接口使用位时钟传输数据，并用字选择信号区分声道。",
    prompt: "用 {target} 按采样率、声道数和时隙宽度算 I²S 位时钟。24 位样本装进 32 位槽时按 32 位算。",
    task: "采样率 48 kHz，每个音频帧包含两个 32 位时隙，求 I²S 位时钟频率，单位 Hz",
  },
  ja: {
    name: "I²S オーディオバス",
    meaning: "ビットクロックとワード選択信号で各チャンネルの音声を直列伝送します。",
    prompt: "{target} の I²S で 24 ビット音声も 32 ビット枠なら幅 32 でクロックを求めてください。",
    task: "48 kHz で 1 フレームに 32 ビットのスロットが二つある場合、I²S ビットクロックを Hz で求めて",
  },
  es: {
    name: "Bus de audio I²S",
    meaning: "Esta interfaz de audio serie usa un reloj de bits y una señal de selección de palabra para distinguir canales.",
    prompt: "En {target} calcula el reloj I²S por ranura de 32 bits aunque la muestra sea de 24.",
    task: "Calcula el reloj de bits I²S en Hz a 48 kHz con dos ranuras de 32 bits por trama",
  },
  ko: {
    name: "I²S 오디오 버스",
    meaning: "비트 클록과 워드 선택 신호를 사용해 채널을 구분하는 직렬 오디오 인터페이스입니다.",
    prompt: "{target} I²S 비트 클록은 24비트 샘플도 32비트 슬롯이면 32로 계산해 주세요.",
    task: "48 kHz에서 프레임당 32비트 슬롯이 두 개일 때 I²S 비트 클록을 Hz로 구해 줘",
  },
  fr: {
    name: "Bus audio I²S",
    meaning: "Cette interface audio série utilise une horloge de bits et un signal de sélection de mot pour séparer les canaux.",
    prompt: "En {target} calcule l’horloge I²S avec le créneau de 32 bits même pour 24 bits utiles.",
    task: "Calcule l’horloge de bits I²S en Hz à 48 kHz avec deux créneaux de 32 bits par trame",
  },
  tags: "I²S audio BCLK WS ESP32 embedded C C++ PCM",
  related: ['sampling-rate', 'dma'],
  demo: () => {
    const frameRate = 48_000
    const slots = 2
    return frameRate * slots * 32
  },
  expected: 3072000,
} satisfies WordDefinition
