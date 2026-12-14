import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 3,
  order: 25,
  en: {
    name: "Transaction",
    meaning: "Group changes so that either all are committed or none take effect.",
    prompt: "Move stock between bins in a single {target} transaction. If the destination exceeds capacity, roll back both changes and verify the total is unchanged.",
    task: "Simulate moving 3 units from bin 1 to bin 2 with counts [8,4]. Roll back if bin 2 exceeds 6 and return both final counts",
  },
  zh: {
    name: "事务",
    meaning: "将一组变更作为整体提交，或通过回滚一起撤销。",
    prompt: "用 {target} 把两个货箱间的库存调拨放进同一事务。目标箱超容量时两边都回滚，核对总库存没变。",
    task: "两个货箱的库存为 [8,4]，模拟从 1 号箱移 3 件到 2 号箱，若 2 号箱超过 6 件则回滚，返回最终库存",
  },
  ja: {
    name: "トランザクション",
    meaning: "複数の変更をまとめ、すべて確定するかすべて取り消します。",
    prompt: "{target} の在庫移動を一つの取引にし容量超過で両方を戻してください。",
    task: "在庫 [8,4] の箱 1 から箱 2 に 3 個移す。箱 2 が 6 個を超えたら取り消し、最終在庫を返す",
  },
  es: {
    name: "Transacción",
    meaning: "Agrupa cambios para que se confirmen todos o no se aplique ninguno.",
    prompt: "En {target} mueve existencias en una transacción y revierte ambos cambios si falta capacidad.",
    task: "Con existencias [8,4], mueve 3 unidades de la caja 1 a la 2. Revierte si la caja 2 supera 6 y devuelve las cantidades finales",
  },
  ko: {
    name: "트랜잭션",
    meaning: "여러 변경을 묶어서 전부 반영하거나 전부 취소합니다.",
    prompt: "{target} 재고 이동을 한 트랜잭션으로 묶고 용량 초과 시 두 변경을 되돌려 주세요.",
    task: "재고가 [8,4]인 1번 상자에서 2번으로 3개 옮기고 2번이 6개를 넘으면 취소한 뒤 최종 재고를 반환해 줘",
  },
  fr: {
    name: "Transaction",
    meaning: "Regroupe des changements pour les valider ou les annuler en bloc.",
    prompt: "En {target} transfère le stock en une transaction et annule les deux écritures en cas de dépassement.",
    task: "Avec des stocks [8,4], déplace 3 unités du bac 1 au bac 2. Annule si le bac 2 dépasse 6 et renvoie les quantités finales",
  },
  tags: "SQL PostgreSQL MySQL SQLite commit rollback ACID database",
  related: ['pagination', 'crud', 'sql-join', 'database-index', 'linearizability', 'eventual-consistency'],
  demo: () => {
    const bins = [8, 4]
    const draft = [...bins]
    draft[0] -= 3
    draft[1] += 3
    return draft[1] <= 6 ? draft : bins
  },
  expected: [8, 4],
} satisfies WordDefinition
