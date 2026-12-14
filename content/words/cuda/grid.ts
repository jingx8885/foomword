import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Grid",
    meaning: "All thread blocks launched for one kernel invocation.",
    prompt: "Our {target} resize kernel misses the last row on odd image sizes. Compute the grid on both axes with ceiling division and test a 1919×1079 frame.",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  zh: {
    name: "线程网格",
    meaning: "一次核函数启动所包含的所有线程块。",
    prompt: "{target} 缩放核函数遇到奇数尺寸会漏掉最后一行。网格的宽高分别向上取整，再用 1919×1079 的图检查右下角。",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  ja: {
    name: "グリッド",
    meaning: "一度の起動に含まれる全スレッドブロックです。",
    prompt: "{target} の拡縮処理で奇数サイズの最終行が欠けます。両軸を切り上げて 1919×1079 の右下を確認してください。",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  es: {
    name: "Malla",
    meaning: "Conjunto de bloques de un lanzamiento del kernel.",
    prompt: "El escalado en {target} pierde la última fila en tamaños impares. Redondea ambos ejes hacia arriba y prueba con 1919×1079.",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  ko: {
    name: "그리드",
    meaning: "한 번의 커널 실행에 포함되는 모든 스레드 블록이에요.",
    prompt: "{target} 크기 조절 시 홀수 이미지의 마지막 줄이 빠져요. 두 축을 올림하고 1919×1079의 오른쪽 아래를 검사해 주세요.",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  fr: {
    name: "Grille",
    meaning: "Ensemble des blocs d’un lancement de noyau.",
    prompt: "Le redimensionnement en {target} perd la dernière ligne des tailles impaires. Arrondis les deux axes au supérieur et vérifie une image 1919×1079.",
    task: "image = 1919 × 1079 · block = 16 × 16 · grid = ?",
  },
  tags: "cuda c++ nvidia gpu gridDim blocks launch configuration 网格",
  related: ['kernel', 'cuda-thread', 'thread-block'],
  demo: () => {
    const size = [1919, 1079]
    return size.map(side => Math.ceil(side / 16))
  },
  expected: [120, 68],
} satisfies WordDefinition
