import type { WordDefinition } from '../../types'

export default {
  phase: 3,
  phaseOrder: 6,
  order: 46,
  en: {
    name: "Zero Copy",
    meaning: "Let multiple operations share a buffer or a view of it to avoid copying the payload.",
    task: "Create a view of the last two bytes of [1,2,3] without copying. Change the original middle byte to 8 and return the view’s values",
  },
  zh: {
    name: "零拷贝",
    meaning: "让多个操作共享缓冲区或其视图，避免复制实际数据。",
    task: "对 [1,2,3] 的末尾两个字节创建无拷贝视图，将原数据中间的字节改为 8，返回视图中的值",
  },
  ja: {
    name: "ゼロコピー",
    meaning: "バッファーやそのビューを複数の処理で共有し、データのコピーを省きます。",
    task: "[1,2,3] の末尾 2 バイトのビューをコピーなしで作り、元の中央のバイトを 8 に変えてビューの値を返して",
  },
  es: {
    name: "Copia cero",
    meaning: "Varias operaciones comparten un búfer o una vista para evitar copiar los datos.",
    task: "Crea una vista sin copia de los dos últimos bytes de [1,2,3]. Cambia el byte central original a 8 y devuelve los valores de la vista",
  },
  ko: {
    name: "제로 카피",
    meaning: "여러 연산이 버퍼나 뷰를 공유해 데이터를 복사하지 않습니다.",
    task: "[1,2,3]의 마지막 두 바이트를 복사 없이 뷰로 만들고 원본 가운데 바이트를 8로 바꾼 뒤 뷰의 값을 반환해 줘",
  },
  fr: {
    name: "Zéro copie",
    meaning: "Plusieurs opérations partagent un tampon ou une vue pour éviter la copie des données.",
    task: "Crée sans copie une vue des deux derniers octets de [1,2,3]. Remplace l’octet du milieu de l’original par 8 et renvoie les valeurs de la vue",
  },
  tags: "C C++ Rust Go Node.js JavaScript buffer I/O performance zero-copy",
  related: ['memory-mapping', 'memory-mapped-i-o', 'dma'],
  demo: () => {
    const source = new Uint8Array([1, 2, 3])
    const view = source.subarray(1)
    source[1] = 8
    return [...view]
  },
  expected: [8, 3],
} satisfies WordDefinition
