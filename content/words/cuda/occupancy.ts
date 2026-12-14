import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Occupancy",
    meaning: "The proportion of an SM’s warp capacity occupied by active warps.",
    prompt: "Increasing the {target} block size cut occupancy. Compare register and shared-memory limits for both versions and report kernel time alongside occupancy.",
    task: "24 active warps / 64 maximum warps → %",
  },
  zh: {
    name: "占用率",
    meaning: "单个流多处理器上活跃线程束占可容纳线程束上限的比例。",
    prompt: "{target} 核函数调大线程块后占用率反而低了。对比两版寄存器和共享内存用量，看看哪个限制了驻留数量，把耗时也一起列出来。",
    task: "24 active warps / 64 maximum warps → %",
  },
  ja: {
    name: "占有率",
    meaning: "SM の最大ワープ数に対するアクティブワープ数の割合です。",
    prompt: "{target} のブロックを大きくしたら占有率が下がりました。レジスタと共有メモリの制約を比較し、実行時間も示してください。",
    task: "24 active warps / 64 maximum warps → %",
  },
  es: {
    name: "Ocupación",
    meaning: "Proporción de warps activos frente al máximo de un SM.",
    prompt: "Al aumentar el bloque en {target} bajó la ocupación. Compara límites de registros y memoria compartida y muestra el tiempo de ambas versiones.",
    task: "24 active warps / 64 maximum warps → %",
  },
  ko: {
    name: "점유율",
    meaning: "SM의 최대 워프 수에 대한 활성 워프 수 비율이에요.",
    prompt: "{target} 블록 크기를 키우니 점유율이 낮아졌어요. 레지스터와 공유 메모리 제약을 비교하고 두 버전의 시간도 알려 주세요.",
    task: "24 active warps / 64 maximum warps → %",
  },
  fr: {
    name: "Occupation",
    meaning: "Rapport entre les warps actifs et la capacité maximale d’un SM.",
    prompt: "Agrandir les blocs en {target} réduit l’occupation. Compare les contraintes de registres et de mémoire partagée ainsi que les durées.",
    task: "24 active warps / 64 maximum warps → %",
  },
  tags: "cuda c++ nvidia gpu sm active resident warps registers 占用率",
  related: ['memory-bandwidth', 'warp-divergence', 'kernel-fusion'],
  demo: () => {
    const activeWarps = 24
    const maxWarps = 64
    return 100 * activeWarps / maxWarps
  },
  expected: 37.5,
} satisfies WordDefinition
