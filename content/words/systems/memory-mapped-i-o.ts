import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 11,
  order: 47,
  en: {
    name: "Memory-Mapped I/O",
    meaning: "Device registers occupy addresses that software can access with memory operations.",
    prompt: "The {target} display simulator writes brightness to the wrong offset. Derive the register position from the configured base and verify a readback in the simulator.",
    task: "Simulate a device with base address 100 and a brightness register at offset 4. Write 75 and return the address and stored value",
  },
  zh: {
    name: "内存映射输入输出",
    meaning: "设备寄存器占用特定地址，软件可以通过内存读写操作访问这些寄存器。",
    prompt: "{target} 显示器模拟器的亮度写错位置了。按配置的基址和偏移算出亮度寄存器位置，在模拟器里写完再读回核对。",
    task: "模拟基地址为 100 的设备，亮度寄存器的偏移量为 4。写入 75，返回寄存器地址和存储值",
  },
  ja: {
    name: "メモリマップドI/O",
    meaning: "機器のレジスターにアドレスを割り当て、メモリ操作で読み書きします。",
    prompt: "{target} の画面教材で基点とオフセットから輝度位置を計算し読戻してください。",
    task: "基底アドレス 100、輝度レジスターのオフセット 4 の機器を模擬し、75 を書いてアドレスと保存値を返して",
  },
  es: {
    name: "E/S mapeada en memoria",
    meaning: "Los registros del dispositivo tienen direcciones accesibles con operaciones de memoria.",
    prompt: "En el simulador en {target} calcula la posición del brillo desde la base y verifica su lectura.",
    task: "Simula un dispositivo de base 100 con un registro de brillo en el desplazamiento 4. Escribe 75 y devuelve la dirección y el valor guardado",
  },
  ko: {
    name: "메모리 매핑 입출력",
    meaning: "장치 레지스터가 주소를 차지하므로 메모리 연산으로 접근할 수 있습니다.",
    prompt: "{target} 디스플레이 시뮬레이터에서 기준 위치와 오프셋으로 밝기 위치를 구해 다시 읽어 주세요.",
    task: "기본 주소 100, 밝기 레지스터 오프셋 4인 장치에 75를 쓴다고 가정하고 주소와 저장한 값을 반환해 줘",
  },
  fr: {
    name: "E/S projetées en mémoire",
    meaning: "Les registres du périphérique ont des adresses accessibles par des opérations mémoire.",
    prompt: "Dans le simulateur en {target}, calcule la position de luminosité par décalage et vérifie la relecture.",
    task: "Simule un périphérique de base 100 avec un registre de luminosité au décalage 4. Écris 75 et renvoie l’adresse et la valeur stockée",
  },
  tags: "MMIO embedded C Rust Linux kernel driver register",
  related: ['memory-mapping', 'zero-copy', 'dma'],
  demo: () => {
    const registers = new Map()
    const address = 100 + 4
    registers.set(address, 75)
    return [address, registers.get(address)]
  },
  expected: [104, 75],
} satisfies WordDefinition
