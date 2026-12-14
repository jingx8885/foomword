import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Profiling",
    meaning: "Measure where a program spends time or resources.",
    prompt: "The {target} importer is slow on large files. Sample CPU stacks during import, rank hot functions and distinguish parsing from time waiting for disk.",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  zh: {
    name: "性能剖析",
    meaning: "测量程序在哪些函数或步骤消耗了时间和资源。",
    prompt: "{target} 导入器处理大文件太慢。导入期间采样 CPU 调用栈，按占比排出热点函数，把解析开销和等待磁盘的时间分开。",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  ja: {
    name: "プロファイリング",
    meaning: "処理時間や資源の消費箇所を測ります。",
    prompt: "{target} の取込中に CPU をサンプリングし、解析とディスク待ちを分けてください。",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  es: {
    name: "Perfilado",
    meaning: "Mide dónde se consumen recursos.",
    prompt: "Muestrea la CPU del importador en {target} y separa análisis de esperas de disco.",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  ko: {
    name: "프로파일링",
    meaning: "시간과 자원을 쓰는 위치를 측정해요.",
    prompt: "{target} 가져오기에서 CPU 스택을 샘플링해 파싱과 디스크 대기를 나눠 주세요.",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  fr: {
    name: "Profilage",
    meaning: "Mesure où sont consommées les ressources.",
    prompt: "Échantillonne la pile CPU de l’import en {target} et sépare analyse et attente disque.",
    task: "samples [parse, read, parse, write, parse] → parse fraction",
  },
  tags: "cpu performance hotspot 采样 热点",
  related: ['benchmark', 'throughput', 'latency'],
  demo: () => {
    const samples = ['parse','read','parse','write','parse']
    return samples.filter(name => name==='parse').length/samples.length
  },
  expected: 0.6,
} satisfies WordDefinition
