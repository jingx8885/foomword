import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 8,
  order: 18,
  en: {
    name: "Copy-on-Write",
    meaning: "Share the same data while reading and make a private copy only when writing.",
    prompt: "Reduce snapshot memory in {target}. Share unchanged data until the first write, then copy only the modified block and verify the original is intact.",
    task: "Share [2,4] between parent and child, copy on the child’s first write of 9 at index 0 and return both arrays",
  },
  zh: {
    name: "写时复制",
    meaning: "读取时共享同一份数据，直到需要写入时才创建私有副本。",
    prompt: "{target} 快照太占内存。没改的数据先共享，第一次写入才复制对应块，核对原快照没被改动。",
    task: "父子进程共享 [2,4]，子进程首次写入时复制数据并将下标 0 改为 9，依次返回父子数组",
  },
  ja: {
    name: "コピーオンライト",
    meaning: "読む間は共有し、書き込み時にだけ専用のコピーを作ります。",
    prompt: "{target} で初回書込まで共有し変更ブロックだけコピーして元を保ってください。",
    task: "親子で [2,4] を共有し、子が最初に添字 0 へ 9 を書くときコピーして親子の配列を返して",
  },
  es: {
    name: "Copia en escritura",
    meaning: "Comparte los datos al leer y crea una copia privada solo al escribir.",
    prompt: "En {target} comparte datos hasta la primera escritura y copia solo el bloque modificado.",
    task: "Comparte [2,4] entre padre e hijo, copia cuando el hijo escribe por primera vez 9 en el índice 0 y devuelve ambos arrays",
  },
  ko: {
    name: "쓰기 시 복사",
    meaning: "읽을 때는 공유하고 쓸 때만 전용 복사본을 만듭니다.",
    prompt: "{target}에서 첫 쓰기까지 공유하고 변경 블록만 복사해 원본을 유지해 주세요.",
    task: "부모와 자식이 [2,4]를 공유하다 자식이 처음으로 인덱스 0에 9를 쓸 때 복사하고 두 배열을 반환해 줘",
  },
  fr: {
    name: "Copie sur écriture",
    meaning: "Les lectures partagent les données et seule l’écriture crée une copie privée.",
    prompt: "En {target} partage jusqu’à la première écriture et copie uniquement le bloc modifié.",
    task: "Partage [2,4] entre parent et enfant, copie quand l’enfant écrit pour la première fois 9 à l’indice 0 et renvoie les deux tableaux",
  },
  tags: "COW Linux fork C++ Rust Swift OS memory",
  related: ['virtual-memory', 'page-table', 'page-fault'],
  demo: () => {
    const parent = [2, 4]
    let child = parent
    function write(value = 0) {
      if (child === parent) child = [...parent]
      child[0] = value
    }
    write(9)
    return [parent, child]
  },
  expected: [[2, 4], [9, 4]],
} satisfies WordDefinition
