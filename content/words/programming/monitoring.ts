import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  en: {
    name: "Monitoring",
    meaning: "Tracking service signals over time to detect failures or degradation.",
    prompt: "Instrument the {target} search endpoint with request counts, 5xx rate and p95 latency by release. Suppress error-rate alerts when there are no requests.",
    task: "Compute the 5xx rate for five requests and flag a rate over 10%.",
  },
  zh: {
    name: "监控",
    meaning: "持续记录服务运行指标，发现故障或性能下降。",
    prompt: "给 {target} 搜索接口补上监控，按版本看请求量、5xx 比例和 p95 延迟。没有流量时别误报，帮我验证告警条件。",
    task: "统计五次请求的 5xx 占比，超过 10% 则告警。",
  },
  ja: {
    name: "監視",
    meaning: "稼働指標を継続的に追い、障害や劣化を検出します。",
    prompt: "{target} 検索 API の件数、5xx 比率、p95 遅延を版別に監視し、無通信時の誤報を防いでください。",
    task: "5 件の 5xx 比率が 10% を超えたら通知します。",
  },
  es: {
    name: "Monitorización",
    meaning: "Seguimiento continuo de señales para detectar fallos o degradación.",
    prompt: "Mide volumen, porcentaje de 5xx y latencia p95 por versión del buscador en {target}. Evita alertas sin tráfico.",
    task: "Alerta si más del 10% de cinco peticiones son 5xx.",
  },
  ko: {
    name: "모니터링",
    meaning: "서비스 지표를 지속적으로 추적해 이상을 찾아요.",
    prompt: "{target} 검색 API의 요청 수, 5xx 비율, p95 지연을 버전별로 추적하고 트래픽이 없으면 알림을 막아 주세요.",
    task: "다섯 요청의 5xx 비율이 10%를 넘으면 알립니다.",
  },
  fr: {
    name: "Supervision",
    meaning: "Suivi continu de signaux de fonctionnement pour détecter les dégradations.",
    prompt: "Mesure volume, taux de 5xx et latence p95 par version de la recherche en {target}. Évite les alertes sans trafic.",
    task: "Signale un taux de 5xx supérieur à 10% sur cinq requêtes.",
  },
  tags: "observability dashboard alert SLO 监控",
  related: ['unit-test', 'deployment', 'rollback'],
  demo: () => {
    const status = [200,200,503,200,200]
    const errors = status.filter(code => code >= 500).length
    return { percent: errors / status.length * 100, alert: errors / status.length > 0.1 }
  },
  expected: { percent: 20, alert: true },
} satisfies WordDefinition
