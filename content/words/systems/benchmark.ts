import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Benchmark",
    meaning: "A repeatable workload for comparing implementations under controlled conditions.",
    prompt: "Benchmark the old and new {target} parsers on the same file. Discard warm-up, report median runtime and verify identical output before comparing speed.",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  zh: {
    name: "基准测试",
    meaning: "固定工作负载和运行条件，重复测量以比较实现差异。",
    prompt: "新旧 {target} 解析器用同一个文件做基准。去掉预热，报告耗时中位数，先确认两版输出一致再比速度。",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  ja: {
    name: "ベンチマーク",
    meaning: "条件と負荷を揃えて性能を比較する試験です。",
    prompt: "{target} の新旧解析器を同じファイルで比べ、出力一致と準備後の中央値を示してください。",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  es: {
    name: "Prueba de rendimiento",
    meaning: "Carga repetible para comparar implementaciones.",
    prompt: "Compara analizadores en {target} sobre el mismo archivo, valida la salida y calcula la mediana sin calentamiento.",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  ko: {
    name: "벤치마크",
    meaning: "같은 조건의 부하로 구현 성능을 비교해요.",
    prompt: "{target} 파서 두 버전에 같은 파일을 넣고 출력 일치와 워밍업 제외 중앙값을 확인해 주세요.",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  fr: {
    name: "Test de performance",
    meaning: "Charge reproductible pour comparer les versions.",
    prompt: "Compare les analyseurs en {target} sur le même fichier, vérifie les sorties et mesure la médiane hors chauffe.",
    task: "times [60,9,11,10] ms · warm-up = 1 · median",
  },
  tags: "performance baseline rust c 基准",
  related: ['throughput', 'latency', 'profiling'],
  demo: () => {
    const times = [60,9,11,10]
    const measured = times.slice(1).sort((left,right) => left-right)
    return measured[1]
  },
  expected: 10,
} satisfies WordDefinition
