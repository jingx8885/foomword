import type { WordDefinition } from '../../types'

export default {
  phase: 2,
  en: {
    name: "Foreign Key",
    meaning: "A reference constrained to a key in a related table.",
    prompt: "We have drafts pointing to deleted authors. Audit foreign keys from {target} and propose a deletion rule that preserves published work.",
    task: "Find unknown author IDs in 1,3,2 when only 1 and 2 exist.",
  },
  zh: {
    name: "外键",
    meaning: "约束记录之间引用关系的键，被引用的值需要存在。",
    prompt: "有些草稿指向已经删除的作者。用 {target} 排查失效的外键引用，设计删除作者时保留已发布文章的规则。",
    task: "已有作者 1 和 2，找出引用 1、3、2 中的无效编号。",
  },
  ja: {
    name: "外部キー",
    meaning: "関連する表のキーを参照する制約です。",
    prompt: "{target} で削除済み著者への参照を調査し、公開記事を残せる外部キーの削除規則を提案してください。",
    task: "著者 1、2 に対して参照 1、3、2 を調べます。",
  },
  es: {
    name: "Clave foránea",
    meaning: "Referencia a una clave de otra tabla.",
    prompt: "Audita en {target} borradores con autores eliminados. Propón una regla de clave foránea que conserve publicaciones.",
    task: "Busca referencias inválidas en 1,3,2 si existen 1 y 2.",
  },
  ko: {
    name: "외래 키",
    meaning: "다른 테이블의 키를 참조하는 제약이에요.",
    prompt: "{target}로 삭제된 작성자를 가리키는 외래 키를 찾고 발행된 글을 보존하는 삭제 정책을 제안해 주세요.",
    task: "작성자 1,2에 대해 참조 1,3,2를 확인합니다.",
  },
  fr: {
    name: "Clé étrangère",
    meaning: "Référence contrainte à la clé d’une table liée.",
    prompt: "Cherche en {target} les références aux auteurs supprimés et propose une règle de clé étrangère qui préserve les publications.",
    task: "Contrôle les références 1,3,2 avec les auteurs 1 et 2.",
  },
  tags: "SQL database relationship FK constraint 外键",
  related: ['data-model', 'database-schema', 'primary-key'],
  effect: [
    "Author {0} does not exist. The draft has a broken reference.",
    "作者 {0} 不存在，这条草稿指向了无效编号。",
    "著者 {0} は存在せず参照が無効です。",
    "El autor {0} no existe.",
    "작성자 {0}이 없어 참조가 잘못됐습니다.",
    "L’auteur {0} n’existe pas.",
  ],
  demo: () => {
    const authors = new Set([1,2])
    return [1,3,2].filter(author => !authors.has(author))
  },
  expected: [3],
} satisfies WordDefinition
