import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Prefix Caching",
    meaning: "Reuse cached KV blocks for an identical beginning of a later prompt.",
    prompt: "Most {target} requests share a system prompt. Count reusable full prefix blocks and ensure changing the template or adapter invalidates incompatible entries.",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  zh: {
    name: "前缀缓存",
    meaning: "后续请求以同样的词元序列开头时，可以复用之前算好的缓存块。",
    prompt: "{target} 服务的大多数请求共用系统提示词。统计能复用多少个完整前缀块，切换对话模板或适配器后别误用旧缓存。",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  ja: {
    name: "プレフィックスキャッシュ",
    meaning: "先頭が同じ入力で以前の KV ブロックを再利用します。",
    prompt: "{target} の共通システム文で再利用可能な完全ブロック数を測り、テンプレートやアダプター変更時の誤用を防いでください。",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  es: {
    name: "Caché de prefijos",
    meaning: "Reutiliza bloques KV si coincide el inicio de otra entrada.",
    prompt: "Las peticiones en {target} comparten instrucciones. Cuenta bloques completos reutilizables y evita aciertos falsos al cambiar plantilla o adaptador.",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  ko: {
    name: "접두어 캐싱",
    meaning: "입력의 시작 부분이 같으면 기존 KV 블록을 재사용해요.",
    prompt: "{target}의 공통 시스템 문구에서 재사용 가능한 전체 블록을 세고 템플릿이나 어댑터가 바뀌면 잘못 재사용하지 않게 해 주세요.",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  fr: {
    name: "Cache de préfixes",
    meaning: "Réutilise les blocs KV du début identique d’une autre entrée.",
    prompt: "Les requêtes en {target} partagent une consigne. Compte les blocs complets réutilisables et empêche les faux succès après changement de gabarit ou d’adaptateur.",
    task: "cached [7,3,4,1,5] · request [7,3,4,8,5] · full blocks of 2",
  },
  tags: "llm python 推理引擎 大模型 reuse prompt cache hit 前缀复用",
  related: ['prefill', 'kv-cache', 'paged-attention'],
  demo: () => {
    const cached = [7, 3, 4, 1, 5]
    const request = [7, 3, 4, 8, 5]
    const difference = request.findIndex((token, index) => cached[index] !== token)
    return Math.floor((difference < 0 ? request.length : difference) / 2) * 2
  },
  expected: 2,
} satisfies WordDefinition
