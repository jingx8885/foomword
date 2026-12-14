import type { WordDefinition } from '../../types'

export default {
  phase: 5,
  phaseOrder: 5,
  order: 26,
  en: {
    name: "Idempotency",
    meaning: "Repeating the same request has the same intended effect as making it once.",
    prompt: "Retries create duplicate shipments in {target}. Make order ID the idempotency key, return the original shipment on retries and test simultaneous submissions.",
    task: "Process order IDs [7,7,8,7] once per ID and return the number of shipments created",
  },
  zh: {
    name: "幂等性",
    meaning: "重复发送同一请求，预期的状态变化与只发送一次相同。",
    prompt: "{target} 接口重试会重复发货。用订单号做幂等键，重复请求返回原发货单，再测两个请求同时到达。",
    task: "按顺序处理订单 [7,7,8,7]，同一编号只处理一次，返回创建的发货单数量",
  },
  ja: {
    name: "冪等性",
    meaning: "同じ要求を繰り返しても、意図した効果は 1 回の場合と変わりません。",
    prompt: "{target} で注文 ID を冪等キーにし、同時送信でも出荷票を一つだけ返してください。",
    task: "注文 ID [7,7,8,7] を ID ごとに 1 回だけ処理して出荷件数を返す",
  },
  es: {
    name: "Idempotencia",
    meaning: "Repetir la misma solicitud tiene el mismo efecto previsto que hacerla una vez.",
    prompt: "En {target} usa el ID del pedido como clave idempotente y prueba envíos simultáneos sin duplicados.",
    task: "Procesa los pedidos [7,7,8,7] una vez por ID y devuelve el número de envíos creados",
  },
  ko: {
    name: "멱등성",
    meaning: "같은 요청을 여러 번 보내도 의도한 효과는 한 번 보냈을 때와 같습니다.",
    prompt: "{target}에서 주문 ID를 멱등 키로 사용하고 동시 요청에도 원래 배송 건만 반환해 주세요.",
    task: "주문 [7,7,8,7]을 ID별로 한 번씩만 처리하고 생성된 배송 건수를 반환해 줘",
  },
  fr: {
    name: "Idempotence",
    meaning: "Répéter une requête a le même effet attendu que l’exécuter une seule fois.",
    prompt: "En {target} utilise l’ID de commande comme clé d’idempotence et teste deux envois simultanés.",
    task: "Traite les commandes [7,7,8,7] une fois par identifiant et renvoie le nombre d’expéditions créées",
  },
  tags: "HTTP REST API Java Python Go retry distributed systems",
  related: ['exponential-backoff', 'error-handling', 'graceful-degradation'],
  demo: () => {
    const shipped = new Set()
    for (const order of [7, 7, 8, 7]) {
      if (!shipped.has(order)) shipped.add(order)
    }
    return shipped.size
  },
  expected: 2,
} satisfies WordDefinition
