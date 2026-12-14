import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  phaseOrder: 4,
  order: 22,
  en: {
    name: "Borrowing",
    meaning: "Use a resource by reference without taking ownership. Rust permits many shared borrows or one exclusive borrow at a time.",
    task: "Simulate a request for an exclusive Rust borrow with shared borrow counts [0,1,2] and no existing exclusive borrow. Return permission flags",
  },
  zh: {
    name: "借用",
    meaning: "通过引用访问资源而不转移所有权。Rust 允许多个共享借用，或一个独占借用。",
    task: "模拟已有共享借用数量分别为 [0,1,2]、没有独占借用时，Rust 是否允许申请独占借用，返回布尔数组",
  },
  ja: {
    name: "借用",
    meaning: "所有権を移さず参照します。Rust では複数の共有借用か一つの排他借用が可能です。",
    task: "Rust の排他借用がないとき、共有借用数 [0,1,2] で排他借用を許可するか順に返して",
  },
  es: {
    name: "Préstamo",
    meaning: "Usa referencias sin tomar posesión. Rust permite varios préstamos compartidos o uno exclusivo.",
    task: "Sin préstamos exclusivos previos, simula una petición exclusiva en Rust con [0,1,2] préstamos compartidos y devuelve los permisos",
  },
  ko: {
    name: "빌림",
    meaning: "소유권을 받지 않고 참조합니다. Rust는 여러 공유 대여 또는 한 독점 대여를 허용합니다.",
    task: "Rust에서 독점 대여가 없고 공유 대여 수가 [0,1,2]일 때 독점 대여 허용 여부를 각각 반환해 줘",
  },
  fr: {
    name: "Emprunt",
    meaning: "On utilise une référence sans prendre possession. Rust permet plusieurs emprunts partagés ou un seul exclusif.",
    task: "Sans emprunt exclusif préalable, simule une demande exclusive en Rust avec [0,1,2] emprunts partagés et renvoie les autorisations",
  },
  tags: "Rust references lifetime borrow checker mutable exclusive",
  related: ['reference-counting', 'garbage-collection', 'ownership', 'raii'],
  demo: () => [0, 1, 2].map(shared => shared === 0),
  expected: [true, false, false],
} satisfies WordDefinition
