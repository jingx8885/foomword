import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 9,
  order: 43,
  en: {
    name: "SIMD",
    meaning: "One processor instruction applies the same operation to multiple data lanes at once.",
    prompt: "Vectorize our {target} sample addition four lanes at a time. Keep a scalar tail and compare against the original on lengths not divisible by four.",
    task: "Simulate four SIMD lanes adding [1,2,3,4] to [10,20,30,40] element by element",
  },
  zh: {
    name: "单指令多数据",
    meaning: "处理器通过一条指令，同时对多个数据通道执行相同的操作。",
    prompt: "{target} 采样相加改成四路 SIMD，剩余不足四个的走标量，拿非整除长度和原循环核对。",
    task: "模拟四通道 SIMD，将 [1,2,3,4] 与 [10,20,30,40] 逐项相加",
  },
  ja: {
    name: "単一命令複数データ",
    meaning: "一つの命令で複数のデータに同じ演算を同時に行います。",
    prompt: "{target} で 4 要素ずつ加算し端数はスカラーで元と照合してください。",
    task: "4 レーンの SIMD を模擬して [1,2,3,4] と [10,20,30,40] の対応する要素を加算して",
  },
  es: {
    name: "Una instrucción, múltiples datos",
    meaning: "Una instrucción aplica la misma operación a varios datos a la vez.",
    prompt: "En {target} suma de cuatro en cuatro y compara el final escalar con el original.",
    task: "Simula cuatro vías SIMD que suman [1,2,3,4] y [10,20,30,40] elemento a elemento",
  },
  ko: {
    name: "단일 명령 다중 데이터",
    meaning: "명령어 하나로 여러 데이터에 같은 연산을 동시에 수행합니다.",
    prompt: "{target}에서 네 개씩 더하고 남은 원소는 스칼라로 계산해 원본과 비교해 주세요.",
    task: "SIMD 4개 레인을 모의 실행해 [1,2,3,4]와 [10,20,30,40]을 같은 위치끼리 더해 줘",
  },
  fr: {
    name: "Instruction unique, données multiples",
    meaning: "Une seule instruction applique la même opération à plusieurs données en parallèle.",
    prompt: "En {target} additionne par quatre puis traite le reste en scalaire et compare à l’original.",
    task: "Simule quatre voies SIMD qui additionnent [1,2,3,4] et [10,20,30,40] élément par élément",
  },
  tags: "SIMD single instruction multiple data vectorization AVX NEON CPU C++ Rust",
  related: ['memory-alignment', 'cache-line'],
  demo: () => {
    const left = [1, 2, 3, 4]
    const right = [10, 20, 30, 40]
    return left.map((value, lane) => value + right[lane])
  },
  expected: [11, 22, 33, 44],
} satisfies WordDefinition
