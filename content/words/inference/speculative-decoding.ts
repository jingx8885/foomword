import type { WordDefinition } from '../../types'

export default {
  phase: 4,
  en: {
    name: "Speculative Decoding",
    meaning: "A cheaper draft proposes several tokens for a target model to verify together.",
    prompt: "Instrument greedy speculative decoding in {target}. Keep the accepted prefix and first correction, then compare full outputs against target-only decoding and report acceptance.",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  zh: {
    name: "推测解码",
    meaning: "先用成本较低的方式提出多个候选词元，再由目标模型批量验证。",
    prompt: "给 {target} 贪心推测解码加日志。保留连续通过的前缀和第一个纠正词元，和目标模型单独生成的完整结果比对，统计接受率。",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  ja: {
    name: "投機的デコード",
    meaning: "軽量な下書きが候補を出し、本体がまとめて確認します。",
    prompt: "{target} の貪欲な投機的生成で一致した先頭と最初の訂正を残し、本体だけの結果と比較して採用率を出してください。",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  es: {
    name: "Decodificación especulativa",
    meaning: "Un borrador barato propone tokens que el modelo principal verifica juntos.",
    prompt: "En {target} conserva el prefijo aceptado y la primera corrección en modo voraz. Compara con el modelo principal y mide la aceptación.",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  ko: {
    name: "추측 디코딩",
    meaning: "가벼운 초안이 제안한 토큰 여러 개를 대상 모델이 함께 검증해요.",
    prompt: "{target} 탐욕 추측 디코딩에서 일치 접두어와 첫 수정만 남기고 대상 모델 단독 출력과 비교해 수락률을 구해 주세요.",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  fr: {
    name: "Décodage spéculatif",
    meaning: "Une ébauche peu coûteuse propose des tokens vérifiés ensemble par le modèle cible.",
    prompt: "En mode glouton sous {target}, garde le préfixe accepté et la première correction. Compare au modèle seul et mesure l’acceptation.",
    task: "greedy · draft [2,7,4,9] · target [2,7,3,9] · accept prefix + correction",
  },
  tags: "llm python 推理引擎 大模型 draft model verify acceptance rate 推测解码",
  related: ['continuous-batching', 'request-scheduler', 'token-budget'],
  demo: () => {
    const draft = [2, 7, 4, 9]
    const target = [2, 7, 3, 9]
    const mismatch = draft.findIndex((token, index) => token !== target[index])
    return target.slice(0, mismatch < 0 ? target.length : mismatch + 1)
  },
  expected: [2,7,3],
} satisfies WordDefinition
