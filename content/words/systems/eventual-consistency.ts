import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 4,
  order: 40,
  en: {
    name: "Eventual Consistency",
    meaning: "If writes stop and updates propagate, replicas eventually agree even if they temporarily differ.",
    prompt: "Our {target} high-score replicas disagree after going offline. Merge by maximum score and verify convergence after updates stop and all messages arrive.",
    task: "Three replicas hold scores [9,4,7]. Simulate everyone exchanging all updates once and keeping the highest score, then return all scores",
  },
  zh: {
    name: "最终一致性",
    meaning: "当写入停止、更新持续传播时，暂时不同的副本最终会达成一致。",
    prompt: "{target} 最高分离线后多个副本不一致。按最大分合并，停止更新并送完消息后检查副本是否收敛。",
    task: "三个副本的得分为 [9,4,7]，模拟所有副本交换全部更新，各自保留最高分，返回同步后的得分",
  },
  ja: {
    name: "結果整合性",
    meaning: "書き込みが止まり更新が伝われば、一時的に異なっていた複製も最終的に一致します。",
    prompt: "{target} で最高点を最大値で統合し全配信後の収束を確認してください。",
    task: "得点 [9,4,7] を持つ 3 つの複製が全更新を一度交換して最高得点を残す。同期後の各得点を返して",
  },
  es: {
    name: "Consistencia eventual",
    meaning: "Si cesan las escrituras y se propagan las actualizaciones, las réplicas acaban coincidiendo.",
    prompt: "En {target} combina máximos y comprueba que las réplicas converjan tras recibir todas las actualizaciones.",
    task: "Tres réplicas tienen puntuaciones [9,4,7]. Simula que intercambian todas las actualizaciones una vez y conservan la mayor puntuación. Devuelve los resultados",
  },
  ko: {
    name: "최종 일관성",
    meaning: "쓰기가 멈추고 갱신 내용이 전파되면 일시적으로 달랐던 복제본도 결국 일치합니다.",
    prompt: "{target} 최고점을 최댓값으로 합치고 전송 완료 후 복제본 수렴을 확인해 주세요.",
    task: "점수 [9,4,7]을 가진 복제본 세 개가 모든 변경을 한 번 교환하고 최고점을 유지할 때 각 점수를 반환해 줘",
  },
  fr: {
    name: "Cohérence éventuelle",
    meaning: "Si les écritures cessent et les mises à jour se propagent, les répliques finissent par converger.",
    prompt: "En {target} fusionne les meilleurs scores par maximum et vérifie la convergence après livraison complète.",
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
