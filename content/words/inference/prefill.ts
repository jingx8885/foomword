import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Prefill",
    meaning: "Process the input prompt to populate the cache and compute the first output distribution.",
    prompt: "First tokens arrive late on long prompts in {target}. Separate queue time from prefill time and bucket the results by input length.",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  zh: {
    name: "预填充",
    meaning: "处理输入序列，填充缓存，并算出第一个输出词元的概率分布。",
    prompt: "{target} 服务遇到长输入时很久才出第一个字。把排队和预填充耗时分开，按输入词元数分桶统计。",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  ja: {
    name: "プリフィル",
    meaning: "入力を処理してキャッシュと初回出力の分布を作ります。",
    prompt: "{target} で長文の初回出力が遅いです。待ち時間とプリフィルを分け、入力長別に集計してください。",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  es: {
    name: "Prellenado",
    meaning: "Procesa la entrada, llena la caché y obtiene la primera distribución de salida.",
    prompt: "En {target} tardamos en responder a textos largos. Separa espera y prellenado y agrupa por longitud.",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  ko: {
    name: "프리필",
    meaning: "입력을 처리해 캐시를 채우고 첫 출력 분포를 계산해요.",
    prompt: "{target}에서 긴 입력의 첫 응답이 느려요. 대기와 프리필 시간을 나누고 입력 길이별로 집계해 주세요.",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  fr: {
    name: "Préremplissage",
    meaning: "Traite l’entrée, remplit le cache et calcule la première distribution de sortie.",
    prompt: "Dans le service en {target}, les longs textes démarrent lentement. Sépare attente et préremplissage par longueur.",
    task: "prompt = [4, 8, 2, 5] · causal attention · visible tokens",
  },
  tags: "llm python 推理引擎 大模型 prompt processing input latency 预填充",
  related: ['kv-cache', 'paged-attention', 'prefix-caching'],
  demo: () => {
    const prompt = [4, 8, 2, 5]
    return prompt.map((_, index) => prompt.slice(0, index + 1))
  },
  expected: [[4],[4,8],[4,8,2],[4,8,2,5]],
} satisfies WordDefinition
