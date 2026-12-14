import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Warp Divergence",
    meaning: "Threads in one warp take different control paths, leaving some lanes inactive on each path.",
    prompt: "Odd and even lanes do different work in our {target} kernel. Group work by branch, preserve output order and profile whether divergence drops.",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  zh: {
    name: "线程束分歧",
    meaning: "同一线程束里的线程走不同分支，执行其中一条路径时部分线程闲置。",
    prompt: "{target} 核函数里奇偶线程走了两条不同分支。试着按分支分组处理，输出恢复原顺序，再看分歧指标有没有下降。",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  ja: {
    name: "ワープ分岐",
    meaning: "ワープ内で経路が分かれ、一部のレーンが休止します。",
    prompt: "{target} の偶数と奇数で処理が違います。分岐ごとにまとめて順序を戻し、分岐の減少を測定してください。",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  es: {
    name: "Divergencia de warp",
    meaning: "Hilos de un warp toman ramas distintas y algunos quedan inactivos.",
    prompt: "En {target} los pares e impares hacen trabajos distintos. Agrupa por rama, conserva el orden de salida y mide la divergencia.",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  ko: {
    name: "워프 발산",
    meaning: "한 워프가 다른 분기로 나뉘어 일부 레인이 쉬게 돼요.",
    prompt: "{target} 커널에서 홀짝 레인이 다른 분기를 타요. 분기별로 묶고 출력 순서를 복원한 뒤 발산을 측정해 주세요.",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  fr: {
    name: "Divergence de warp",
    meaning: "Les threads d’un warp suivent des chemins différents et certains restent inactifs.",
    prompt: "Les voies paires et impaires diffèrent en {target}. Regroupe par branche, rétablis l’ordre de sortie et mesure la divergence.",
    task: "warp = 0…31 · if (lane % 2 === 0) → [even, odd]",
  },
  tags: "cuda c++ nvidia gpu branch simt lane 分支分歧",
  related: ['occupancy', 'memory-bandwidth', 'kernel-fusion'],
  demo: () => {
    const lanes = Array.from({ length: 32 }, (_, index) => index)
    return [lanes.filter(index => index % 2 === 0).length, lanes.filter(index => index % 2 !== 0).length]
  },
  expected: [16,16],
} satisfies WordDefinition
