import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 2,
  order: 8,
  en: {
    name: "I2C",
    meaning: "A clock line and a shared data line connect devices selected by address.",
    task: "Build the first I²C byte for 7-bit address 0x48 followed by a read bit of 1. Return an 8-bit string",
  },
  zh: {
    name: "I²C 总线",
    meaning: "通过时钟线和共享数据线连接多个设备，用地址选择通信对象。",
    task: "将 7 位地址 0x48 后接读标志 1，生成 I²C 首字节并返回 8 位字符串",
  },
  ja: {
    name: "I²C バス",
    meaning: "クロック線とデータ線を共有し、アドレスで機器を選びます。",
    task: "7 ビットアドレス 0x48 に読み出しビット 1 を続け、I²C の先頭バイトを 8 桁のビット列で返して",
  },
  es: {
    name: "Bus I²C",
    meaning: "Los dispositivos comparten líneas de reloj y datos y se seleccionan por dirección.",
    task: "Añade el bit de lectura 1 a la dirección de 7 bits 0x48 y devuelve el primer byte I²C como cadena de 8 bits",
  },
  ko: {
    name: "I²C 버스",
    meaning: "클록 선과 데이터 선을 공유하고 주소로 장치를 선택합니다.",
    task: "7비트 주소 0x48 뒤에 읽기 비트 1을 붙여 I²C의 첫 바이트를 8비트 문자열로 반환해 줘",
  },
  fr: {
    name: "Bus I²C",
    meaning: "Les périphériques partagent une horloge et une ligne de données et se sélectionnent par adresse.",
    task: "Ajoute le bit de lecture 1 à l’adresse 7 bits 0x48 et renvoie le premier octet I²C en chaîne de 8 bits",
  },
  tags: "I²C SDA SCL Wire Arduino C C++ MicroPython bus",
  related: ['spi', 'uart', 'can-bus'],
  demo: () => ((0x48 << 1) | 1).toString(2).padStart(8, '0'),
  expected: '10010001',
} satisfies WordDefinition
