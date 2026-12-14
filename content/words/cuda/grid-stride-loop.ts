import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Grid-stride Loop",
    meaning: "Each thread advances by the total grid thread count to cover larger inputs.",
    prompt: "Our {target} vector kernel silently skips elements beyond the grid. Use a grid-stride loop and test that every index is visited exactly once with a small fixed grid.",
    task: "N = 8 · threads = 3 · index += 3",
  },
  zh: {
    name: "网格步长循环",
    meaning: "每次跨过整个网格的线程总数，让同一线程处理后续元素。",
    prompt: "{target} 向量核函数超过网格容量的部分被漏掉了。改成网格步长循环，固定一个很小的网格，验证所有下标都恰好访问一次。",
    task: "N = 8 · threads = 3 · index += 3",
  },
  ja: {
    name: "グリッドストライドループ",
    meaning: "全スレッド数を刻みに次の要素へ進むループです。",
    prompt: "{target} のグリッドより大きな入力が欠けます。全スレッド数ずつ進め、小さなグリッドでも各要素を一度だけ処理してください。",
    task: "N = 8 · threads = 3 · index += 3",
  },
  es: {
    name: "Bucle con salto de malla",
    meaning: "Cada hilo avanza por el número total de hilos de la malla.",
    prompt: "El kernel en {target} omite datos más allá de la malla. Avanza por el total de hilos y prueba que cada índice se visita una vez.",
    task: "N = 8 · threads = 3 · index += 3",
  },
  ko: {
    name: "그리드 스트라이드 루프",
    meaning: "전체 스레드 수만큼 건너뛰며 다음 원소를 처리해요.",
    prompt: "{target} 커널이 그리드보다 큰 입력을 놓쳐요. 전체 스레드 수만큼 이동해 작은 그리드에서도 모든 인덱스를 한 번씩 방문하는지 검사해 주세요.",
    task: "N = 8 · threads = 3 · index += 3",
  },
  fr: {
    name: "Boucle au pas de grille",
    meaning: "Chaque thread avance du nombre total de threads de la grille.",
    prompt: "Le noyau en {target} ignore la fin des grandes entrées. Utilise le pas de grille et vérifie que chaque indice est visité une seule fois.",
    task: "N = 8 · threads = 3 · index += 3",
  },
  tags: "cuda c++ nvidia gpu for stride gridDim blockDim 索引 步长",
  related: ['cuda-stream', 'cuda-event', 'synchronization'],
  demo: () => {
    const threads = 3
    return Array.from({ length: threads }, (_, start) => {
      const indices = []
      for (let index = start; index < 8; index += threads) indices.push(index)
      return indices
    })
  },
  expected: [[0,3,6],[1,4,7],[2,5]],
} satisfies WordDefinition
