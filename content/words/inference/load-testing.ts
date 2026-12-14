import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Load Testing",
    meaning: "Exercise a service with controlled traffic to find how it behaves under demand.",
    prompt: "Replay a fixed prompt mix on the local {target} engine at 4, 8 and 16 concurrent requests. Exclude warm-up and find the highest level meeting the P99 target.",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  zh: {
    name: "负载测试",
    meaning: "用可控的请求压力观察服务在不同负载下的表现。",
    prompt: "在本地 {target} 引擎上固定一批长短请求，分 4、8、16 并发跑。剔除预热数据，找出满足 P99 目标的最高并发档位。",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  ja: {
    name: "負荷試験",
    meaning: "制御した要求量でサービスの挙動を測ります。",
    prompt: "ローカルの {target} に同じ入力を並列 4、8、16 件で流し、準備期間を除いて P99 目標を守る最大値を求めてください。",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  es: {
    name: "Prueba de carga",
    meaning: "Mide el servicio con tráfico controlado.",
    prompt: "Repite las mismas entradas en el motor local en {target} con 4, 8 y 16 peticiones simultáneas. Excluye el calentamiento y busca el máximo que cumple P99.",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  ko: {
    name: "부하 테스트",
    meaning: "제어한 트래픽으로 부하별 서비스 동작을 측정해요.",
    prompt: "로컬 {target} 엔진에 같은 요청을 동시성 4, 8, 16으로 보내고 워밍업 제외 후 P99 목표를 지키는 최대 단계를 구해 주세요.",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  fr: {
    name: "Test de charge",
    meaning: "Observe un service avec un trafic contrôlé.",
    prompt: "Rejoue les mêmes entrées sur le moteur local en {target} avec 4, 8 et 16 requêtes simultanées. Écarte l’échauffement et cherche le maximum respectant le P99.",
    task: "concurrency → P99 ms · 4→85, 8→170, 16→360 · limit ≤ 200 ms",
  },
  tags: "llm python 推理引擎 大模型 concurrency benchmark serving sla qps 压测",
  related: ['ttft', 'tpot', 'tokens-per-second'],
  demo: () => {
    const runs = [{ concurrency: 4, p99: 85 }, { concurrency: 8, p99: 170 }, { concurrency: 16, p99: 360 }]
    return Math.max(...runs.filter(run => run.p99 <= 200).map(run => run.concurrency))
  },
  expected: 8,
} satisfies WordDefinition
