import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 6,
  order: 19,
  en: {
    name: "Reference Counting",
    meaning: "Track how many strong references keep an object alive and release it when the count reaches zero.",
    prompt: "Trace {target} image references across two views. Releasing the first view must not free the image, and closing the last must release it exactly once.",
    task: "Start with one reference, retain once and release twice. Return the count after each operation",
  },
  zh: {
    name: "引用计数",
    meaning: "跟踪持有对象的强引用数，计数降到零时释放对象。",
    prompt: "{target} 两个视图共享图片。跟一下引用计数，第一个关闭不能释放图片，最后一个关闭只能释放一次。",
    task: "初始有 1 个引用，新增 1 次再释放 2 次，返回每次操作后的引用数",
  },
  ja: {
    name: "参照カウント",
    meaning: "オブジェクトへの強参照を数え、0 になったら解放します。",
    prompt: "{target} の共有画像を最後の画面が閉じた時だけ一度解放してください。",
    task: "参照数 1 から 1 回保持し 2 回解放し、各操作後の数を返して",
  },
  es: {
    name: "Conteo de referencias",
    meaning: "Cuenta las referencias fuertes a un objeto y lo libera cuando llegan a cero.",
    prompt: "En {target} libera la imagen compartida una vez al cerrar la última vista.",
    task: "Empieza con una referencia, retén una vez y libera dos. Devuelve el recuento tras cada operación",
  },
  ko: {
    name: "참조 카운팅",
    meaning: "객체를 유지하는 강한 참조 수를 세고 0이 되면 해제합니다.",
    prompt: "{target} 공유 이미지는 마지막 뷰가 닫힐 때 한 번만 해제해 주세요.",
    task: "참조 1개에서 한 번 획득하고 두 번 해제한 뒤 각 연산 직후의 참조 수를 반환해 줘",
  },
  fr: {
    name: "Comptage de références",
    meaning: "On compte les références fortes et on libère l’objet quand le compteur tombe à zéro.",
    prompt: "En {target} libère l’image partagée une seule fois à la fermeture de la dernière vue.",
    task: "Pars d’une référence, ajoute une référence puis libère-en deux successivement. Renvoie le compteur après chaque opération",
  },
  tags: "Swift ARC Rust Rc Arc C++ shared_ptr Python memory management",
  related: ['garbage-collection', 'ownership', 'borrowing', 'raii'],
  demo: () => {
    let count = 1
    return [1, -1, -1].map(change => {
      count += change
      return count
    })
  },
  expected: [2, 1, 0],
} satisfies WordDefinition
