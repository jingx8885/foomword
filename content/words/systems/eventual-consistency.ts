import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 40,
  en: {
    name: "Eventual Consistency",
    meaning: "If writes stop and updates propagate, replicas eventually agree even if they temporarily differ.",
    task: "Three replicas hold scores [9,4,7]. Simulate everyone exchanging all updates once and keeping the highest score, then return all scores",
  },
  zh: {
    name: "最终一致性",
    meaning: "当写入停止、更新持续传播时，暂时不同的副本最终会达成一致。",
    task: "三个副本的得分为 [9,4,7]，模拟所有副本交换全部更新，各自保留最高分，返回同步后的得分",
  },
  ja: {
    name: "結果整合性",
    meaning: "書き込みが止まり更新が伝われば、一時的に異なっていた複製も最終的に一致します。",
    task: "得点 [9,4,7] を持つ 3 つの複製が全更新を一度交換して最高得点を残す。同期後の各得点を返して",
  },
  es: {
    name: "Consistencia eventual",
    meaning: "Si cesan las escrituras y se propagan las actualizaciones, las réplicas acaban coincidiendo.",
    task: "Tres réplicas tienen puntuaciones [9,4,7]. Simula que intercambian todas las actualizaciones una vez y conservan la mayor puntuación. Devuelve los resultados",
  },
  ko: {
    name: "최종 일관성",
    meaning: "쓰기가 멈추고 갱신 내용이 전파되면 일시적으로 달랐던 복제본도 결국 일치합니다.",
    task: "점수 [9,4,7]을 가진 복제본 세 개가 모든 변경을 한 번 교환하고 최고점을 유지할 때 각 점수를 반환해 줘",
  },
  fr: {
    name: "Cohérence éventuelle",
    meaning: "Si les écritures cessent et les mises à jour se propagent, les répliques finissent par converger.",
    task: "Trois répliques ont les scores [9,4,7]. Simule un échange de toutes les mises à jour où chacune garde le score maximal et renvoie les scores finaux",
  },
  tags: "distributed systems replication CRDT database convergence NoSQL",
  related: ['linearizability', 'transaction'],
  demo: () => {
    const scores = [9, 4, 7]
    return scores.map(local => Math.max(local, ...scores))
  },
  expected: [9, 9, 9],
} satisfies WordDefinition
