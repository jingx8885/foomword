import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 5,
  order: 7,
  en: {
    name: "Bit Mask",
    meaning: "A pattern of bits selects which positions to read or update in an integer.",
    prompt: "Read the low four status bits in {target} without disturbing upper flags. Add a case where every upper bit is set.",
    task: "Extract the lowest four bits of 0xAB using bitwise AND and return the decimal value",
  },
  zh: {
    name: "位掩码",
    meaning: "用一组二进制位指定整数中要读取或修改的位置。",
    prompt: "{target} 状态字里只取低四位，高位标志不能受影响。补一组高位全为 1 的输入。",
    task: "用按位与取出 0xAB 的最低 4 位，返回十进制值",
  },
  ja: {
    name: "ビットマスク",
    meaning: "整数で読み書きするビット位置を選ぶパターンです。",
    prompt: "{target} で上位を変えず下位 4 ビットを取り、上位全 1 も試してください。",
    task: "ビット AND で 0xAB の下位 4 ビットを取り出し、十進数で返して",
  },
  es: {
    name: "Máscara de bits",
    meaning: "Un patrón de bits selecciona las posiciones que se leen o modifican en un entero.",
    prompt: "En {target} extrae cuatro bits bajos sin alterar los altos y prueba todos activos.",
    task: "Extrae los 4 bits inferiores de 0xAB con AND bit a bit y devuelve su valor decimal",
  },
  ko: {
    name: "비트 마스크",
    meaning: "정수에서 읽거나 바꿀 위치를 선택하는 비트 패턴입니다.",
    prompt: "{target}의 상위 플래그를 유지하고 하위 4비트를 추출해 주세요.",
    task: "비트 AND로 0xAB에서 하위 4비트를 추출해 십진수로 반환해 줘",
  },
  fr: {
    name: "Masque de bits",
    meaning: "Un motif de bits sélectionne les positions à lire ou à modifier dans un entier.",
    prompt: "En {target} extrais les quatre bits faibles sans modifier les drapeaux hauts.",
    task: "Extrais les 4 bits de poids faible de 0xAB par ET bit à bit et renvoie leur valeur décimale",
  },
  tags: "C C++ Rust Assembly JavaScript bitwise flags binary",
  related: ['endianness', 'twos-complement', 'integer-overflow', 'fixed-point-arithmetic'],
  demo: () => 0xAB & 0x0F,
  expected: 11,
} satisfies WordDefinition
