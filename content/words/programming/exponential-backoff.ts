import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 6,
  order: 36,
  en: {
    name: "Exponential Backoff",
    meaning: "Multiply the retry delay by a fixed factor after each failure, usually up to a limit.",
    prompt: "Our {target} sync retries immediately on transient failures. Start at 100 ms, double up to 500 ms, stop after four retries and do not retry validation errors.",
    task: "Return four retry delays starting at 100 ms, doubling each time and capping the delay at 500 ms",
  },
  zh: {
    name: "指数退避",
    meaning: "每次失败后，将重试前的等待时间按固定倍数延长，通常设有上限。",
    prompt: "{target} 同步服务遇到短暂失败会连续重试。首轮等 100 毫秒，之后翻倍，最多等 500 毫秒，重试四次就停，参数错误不要重试。",
    task: "返回 4 次重试的等待时间，从 100 毫秒开始，每次翻倍，最多 500 毫秒",
  },
  ja: {
    name: "指数バックオフ",
    meaning: "失敗するたびに再試行までの待ち時間を一定の倍率で延ばします。通常は上限を設けます。",
    prompt: "{target} の一時障害だけ 100 ms から倍増、上限 500 ms で 4 回まで再試行してください。",
    task: "100 ms から始め、毎回 2 倍、上限 500 ms として 4 回の再試行の待ち時間を返す",
  },
  es: {
    name: "Espera exponencial",
    meaning: "Tras cada fallo, multiplica la espera entre reintentos por un factor fijo, normalmente hasta un límite.",
    prompt: "En {target} reintenta solo fallos transitorios cuatro veces, duplicando desde 100 hasta 500 ms.",
    task: "Devuelve cuatro esperas de reintento empezando en 100 ms y duplicando cada vez hasta un máximo de 500 ms",
  },
  ko: {
    name: "지수 백오프",
    meaning: "실패할 때마다 재시도까지의 대기 시간을 일정한 배수로 늘립니다. 보통 상한을 둡니다.",
    prompt: "{target} 일시 오류만 100ms부터 두 배로 늘려 최대 500ms, 네 번까지 재시도해 주세요.",
    task: "100ms에서 시작해 매번 두 배로 늘리고 최대 500ms로 제한해 재시도 4회의 대기 시간을 반환해 줘",
  },
  fr: {
    name: "Temporisation exponentielle",
    meaning: "Après chaque échec, on multiplie le délai avant le prochain essai par un facteur fixe, généralement avec un plafond.",
    prompt: "En {target} relance uniquement les erreurs temporaires quatre fois, de 100 à 500 ms par doublement.",
    task: "Renvoie quatre délais avant nouvelle tentative en partant de 100 ms et en doublant à chaque fois avec un plafond de 500 ms",
  },
  tags: "HTTP API network retry distributed systems Go Java Python JavaScript",
  related: ['idempotency', 'error-handling', 'graceful-degradation'],
  demo: () => Array.from({ length: 4 }, (_unused, attempt) => Math.min(500, 100 * 2 ** attempt)),
  expected: [100, 200, 400, 500],
} satisfies WordDefinition
