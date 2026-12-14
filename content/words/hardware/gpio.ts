import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 1,
  order: 2,
  en: {
    name: "GPIO",
    meaning: "Configure individual pins to read digital signals or drive high and low outputs.",
    prompt: "The {target} indicator driver changes neighboring pins. Update only the selected GPIO bits and compare the port before and after.",
    task: "In a simulated 4-bit port initially 1001, set bit 1 and clear bit 3. Count from the right at 0 and return four bits",
  },
  zh: {
    name: "通用输入输出",
    meaning: "把引脚配置为数字输入，或用它输出高低电平。",
    prompt: "{target} 指示灯驱动改一个引脚，旁边也跟着变。只更新选中的 GPIO 位，核对端口其他位保持不变。",
    task: "模拟初值为 1001 的 4 位端口，最右位编号为 0。置位第 1 位、清零第 3 位，返回四位字符串",
  },
  ja: {
    name: "汎用入出力",
    meaning: "各ピンをデジタル入力または高低の信号を出す出力に設定できます。",
    prompt: "{target} の対象 GPIO だけ変更し隣のビットが不変か確認してください。",
    task: "4 ビットのポート 1001 を模擬して、右端を 0 としてビット 1 をセットしビット 3 をクリアした 4 桁を返して",
  },
  es: {
    name: "Entrada y salida de propósito general",
    meaning: "Cada pin puede configurarse para leer señales digitales o emitir un nivel alto o bajo.",
    prompt: "Cambia solo los bits GPIO elegidos en {target} y verifica los demás.",
    task: "Simula un puerto de 4 bits en 1001. Activa el bit 1 y borra el 3 contando desde 0 a la derecha. Devuelve cuatro bits",
  },
  ko: {
    name: "범용 입출력",
    meaning: "각 핀을 디지털 입력이나 높고 낮은 신호를 내는 출력으로 설정합니다.",
    prompt: "{target} GPIO 선택 비트만 바꾸고 이웃 핀은 유지해 주세요.",
    task: "4비트 포트 1001에서 오른쪽 끝을 0번으로 세어 1번 비트를 켜고 3번 비트를 끈 뒤 네 자리를 반환해 줘",
  },
  fr: {
    name: "Entrées et sorties à usage général",
    meaning: "Chaque broche peut lire un signal numérique ou produire un niveau haut ou bas.",
    prompt: "En {target} modifie les seuls bits GPIO choisis et vérifie les voisins.",
    task: "Simule un port de 4 bits à 1001. Depuis la droite à partir de 0, mets le bit 1 à 1 et le bit 3 à 0. Renvoie les quatre bits",
  },
  tags: "Arduino Raspberry-Pi C C++ Python embedded digital pin",
  related: ['pull-up-resistor', 'button-debouncing', 'rising-edge'],
  demo: () => {
    let port = 0b1001
    port |= 1 << 1
    port &= ~(1 << 3)
    return port.toString(2).padStart(4, '0')
  },
  expected: '0011',
} satisfies WordDefinition
