import type { WordDefinition } from '../../types'

export default {
  phase: 1,
  phaseOrder: 7,
  order: 2,
  en: {
    name: "Pointer",
    meaning: "A pointer holds an address. Dereferencing it accesses the value stored there.",
    task: "Model memory as [10,20,30], point to zero-based index 1, add 5 through the pointer and return memory",
  },
  zh: {
    name: "指针",
    meaning: "指针保存地址，通过解引用就能访问该位置的值。",
    task: "用 [10,20,30] 模拟内存，让指针指向下标 1，通过指针将该值加 5，返回内存内容",
  },
  ja: {
    name: "ポインタ",
    meaning: "アドレスを保持し、逆参照でその場所の値にアクセスします。",
    task: "メモリ [10,20,30] の 0 始まりの添字 1 を指し、ポインタ経由で 5 を加えたメモリを返して",
  },
  es: {
    name: "Puntero",
    meaning: "Guarda una dirección y permite acceder mediante ella al valor almacenado.",
    task: "En la memoria [10,20,30], apunta al índice 1 contando desde 0, suma 5 mediante el puntero y devuelve la memoria",
  },
  ko: {
    name: "포인터",
    meaning: "주소를 저장하며 역참조로 해당 위치의 값에 접근합니다.",
    task: "메모리 [10,20,30]에서 0부터 센 인덱스 1을 가리키고 포인터로 5를 더한 뒤 메모리를 반환해 줘",
  },
  fr: {
    name: "Pointeur",
    meaning: "Il contient une adresse. Le déréférencer donne accès à la valeur stockée.",
    task: "Dans la mémoire [10,20,30], pointe sur l’indice 1 en partant de 0, ajoute 5 via le pointeur et renvoie la mémoire",
  },
  tags: "C C++ Rust Zig Go address dereference",
  related: ['stack', 'heap', 'memory-mapping'],
  demo: () => {
    const memory = [10, 20, 30]
    const pointer = 1
    memory[pointer] += 5
    return memory
  },
  expected: [10, 25, 30],
} satisfies WordDefinition
