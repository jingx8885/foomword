import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 7,
  order: 23,
  en: {
    name: "SQL Join",
    meaning: "Combine related rows from tables by matching columns such as a customer ID.",
    prompt: "The {target} order report needs customer names. Join orders to users by ID, return only matched rows and explain how many orders lacked a match.",
    task: "Simulate an inner join of orders [2,1,3] by user ID with users 1=Ada and 2=Kai and return names in order",
  },
  zh: {
    name: "SQL 表连接",
    meaning: "按照客户编号等关联字段匹配并组合不同表中的行。",
    prompt: "{target} 订单报表要带客户名。按用户 ID 内连接，只展示匹配成功的记录，另外统计有多少订单没匹配上。",
    task: "订单中的用户编号依次为 [2,1,3]，用户表为 1=Ada、2=Kai，模拟内连接并按订单顺序返回名字",
  },
  ja: {
    name: "SQL結合",
    meaning: "顧客 ID などの共通列を使って複数の表の行を結び付けます。",
    prompt: "{target} で注文と顧客を ID で内部結合し、不一致件数も示してください。",
    task: "注文のユーザー ID [2,1,3] と利用者 1=Ada、2=Kai の内部結合を模擬し、注文順に名前を返す",
  },
  es: {
    name: "Unión de tablas SQL",
    meaning: "Combina filas de tablas relacionadas mediante columnas como el ID de cliente.",
    prompt: "En {target} une pedidos y clientes por ID con unión interna y cuenta los no encontrados.",
    task: "Simula un INNER JOIN de pedidos con ID de usuario [2,1,3] y usuarios 1=Ada y 2=Kai. Devuelve los nombres en orden de pedido",
  },
  ko: {
    name: "SQL 조인",
    meaning: "고객 ID와 같은 열을 기준으로 여러 테이블의 관련 행을 결합합니다.",
    prompt: "{target}로 주문과 고객을 ID로 내부 조인하고 매칭 실패 수를 집계해 주세요.",
    task: "주문의 사용자 ID [2,1,3]과 사용자 1=Ada, 2=Kai를 내부 조인해 주문 순서대로 이름을 반환해 줘",
  },
  fr: {
    name: "Jointure SQL",
    meaning: "Associe les lignes de plusieurs tables par des colonnes communes comme l’identifiant client.",
    prompt: "En {target} joins commandes et clients par ID en jointure interne et compte les absences.",
    task: "Simule une jointure interne entre les commandes des utilisateurs [2,1,3] et les utilisateurs 1=Ada et 2=Kai. Renvoie les noms dans l’ordre des commandes",
  },
  tags: "SQL PostgreSQL MySQL SQLite inner join database relational",
  related: ['pagination', 'crud', 'database-index', 'transaction'],
  effect: [
    "Two orders match: {value}. User 3 is missing, so one order is excluded.",
    "两笔订单匹配到 {value}。用户 3 不存在，因此还有一笔订单没出现在结果里。",
    "{value} が一致し、ユーザー 3 の注文は除外。",
    "Coinciden {value}. Se excluye el pedido del usuario 3.",
    "{value} 일치, 사용자 3의 주문은 제외됩니다.",
    "{value} correspondent. La commande du client 3 est exclue.",
  ],
  demo: () => {
    const users = [{ id: 1, name: 'Ada' }, { id: 2, name: 'Kai' }]
    return [2, 1, 3].flatMap(id => users.filter(user => user.id === id).map(user => user.name))
  },
  expected: ['Kai', 'Ada'],
} satisfies WordDefinition
